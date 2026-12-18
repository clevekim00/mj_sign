package com.mj.sign;

import com.mj.sign.protos.LandmarkProto.ClientStreamChunk;
import com.mj.sign.protos.LandmarkProto.LandmarkFrame;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class SessionBufferService {

    private final int minFramesForInference;
    private final int maxBufferedFrames;
    private final long idleTimeoutMillis;
    private final Clock clock;
    private final BridgeMetricsService metricsService;
    private final ConcurrentHashMap<String, BufferState> sessionBuffers = new ConcurrentHashMap<>();
    private final AtomicInteger totalBufferedFrames = new AtomicInteger(0);

    @org.springframework.beans.factory.annotation.Autowired
    public SessionBufferService(
            @Value("${sign.window.min-frames:8}") int minFramesForInference,
            @Value("${sign.window.max-buffered-frames:24}") int maxBufferedFrames,
            @Value("${sign.window.idle-timeout-ms:1200}") long idleTimeoutMillis,
            BridgeMetricsService metricsService
    ) {
        this(minFramesForInference, maxBufferedFrames, idleTimeoutMillis, Clock.systemUTC(), metricsService);
    }

    SessionBufferService(
            int minFramesForInference,
            int maxBufferedFrames,
            long idleTimeoutMillis,
            Clock clock,
            BridgeMetricsService metricsService
    ) {
        this.minFramesForInference = minFramesForInference;
        this.maxBufferedFrames = maxBufferedFrames;
        this.idleTimeoutMillis = idleTimeoutMillis;
        this.clock = clock;
        this.metricsService = metricsService;
    }

    public BufferedChunkResult append(ClientStreamChunk incomingChunk) {
        long now = clock.millis();
        String sessionId = incomingChunk.getSessionId();
        BufferState state = sessionBuffers.computeIfAbsent(
                sessionId,
                ignored -> new BufferState()
        );
        
        synchronized (state) {
            state.envelope = incomingChunk.toBuilder().clearFrames().build();
            int addedFrames = incomingChunk.getFramesCount();
            state.frames.addAll(incomingChunk.getFramesList());
            state.lastUpdatedAtMillis = now;
            state.scheduleToken++;
            totalBufferedFrames.addAndGet(addedFrames);

            if (state.frames.size() >= maxBufferedFrames && incomingChunk.getSegmentId().isEmpty()) {
                ClientStreamChunk chunk = state.chunk();
                int bufferedFrameCount = state.frames.size();
                
                int keepFrom = Math.max(0, state.frames.size() - minFramesForInference);
                int removedFrames = keepFrom;
                state.frames = new ArrayList<>(state.frames.subList(keepFrom, state.frames.size()));
                totalBufferedFrames.addAndGet(-removedFrames);
                
                state.lastUpdatedAtMillis = now;
                updateMetrics();
                return new BufferedChunkResult(true, chunk, bufferedFrameCount, state.scheduleToken, false);
            }

            if (state.frames.size() >= minFramesForInference) {
                ClientStreamChunk chunk = state.chunk();
                int bufferedFrameCount = state.frames.size();
                sessionBuffers.remove(sessionId);
                totalBufferedFrames.addAndGet(-bufferedFrameCount);
                updateMetrics();
                return new BufferedChunkResult(true, chunk, bufferedFrameCount, state.scheduleToken, false);
            }

            updateMetrics();
            return new BufferedChunkResult(
                    false,
                    state.chunk(),
                    state.frames.size(),
                    state.scheduleToken,
                    false
            );
        }
    }

    public Optional<BufferedChunkResult> flushIfIdle(String sessionId, long scheduleToken) {
        BufferState state = sessionBuffers.get(sessionId);
        if (state == null) {
            return Optional.empty();
        }

        synchronized (state) {
            if (state.frames.isEmpty() || state.scheduleToken != scheduleToken) {
                return Optional.empty();
            }

            long now = clock.millis();
            if ((now - state.lastUpdatedAtMillis) < idleTimeoutMillis) {
                return Optional.empty();
            }

            ClientStreamChunk chunk = state.chunk();
            int bufferedFrameCount = state.frames.size();
            sessionBuffers.remove(sessionId);
            totalBufferedFrames.addAndGet(-bufferedFrameCount);
            updateMetrics();
            return Optional.of(
                    new BufferedChunkResult(true, chunk, bufferedFrameCount, scheduleToken, true)
            );
        }
    }

    public boolean acceptsSegment(String sessionId, String segmentId) {
        BufferState state = sessionBuffers.get(sessionId);
        if (state == null) return true;
        synchronized (state) {
            return state.frames.isEmpty() || state.envelope.getSegmentId().equals(segmentId);
        }
    }

    public Optional<BufferedChunkResult> flushNow(String sessionId) {
        return flushNow(sessionId, null);
    }

    public Optional<BufferedChunkResult> flushNow(String sessionId, ClientStreamChunk endMarker) {
        BufferState state = sessionBuffers.get(sessionId);
        if (state == null) {
            return Optional.empty();
        }
        synchronized (state) {
            if (state.frames.isEmpty()) {
                return Optional.empty();
            }
            if (endMarker != null) {
                state.envelope = endMarker.toBuilder().clearFrames().build();
            }
            ClientStreamChunk chunk = state.chunk();
            int bufferedFrameCount = state.frames.size();
            sessionBuffers.remove(sessionId, state);
            totalBufferedFrames.addAndGet(-bufferedFrameCount);
            updateMetrics();
            return Optional.of(
                    new BufferedChunkResult(true, chunk, bufferedFrameCount, state.scheduleToken, false)
            );
        }
    }

    public int restore(ClientStreamChunk chunk) {
        BufferState state = sessionBuffers.computeIfAbsent(chunk.getSessionId(), ignored -> new BufferState());
        synchronized (state) {
            if (state.frames.isEmpty()) {
                state.envelope = chunk.toBuilder().clearFrames().build();
            } else if (!state.envelope.getSegmentId().equals(chunk.getSegmentId())) {
                return chunk.getFramesCount();
            }
            state.frames.addAll(0, chunk.getFramesList());
            int droppedFrames = Math.max(0, state.frames.size() - maxBufferedFrames);
            if (droppedFrames > 0) {
                state.frames = new ArrayList<>(state.frames.subList(droppedFrames, state.frames.size()));
            }
            int restoredFrames = chunk.getFramesCount() - droppedFrames;
            totalBufferedFrames.addAndGet(restoredFrames);
            state.lastUpdatedAtMillis = clock.millis();
            state.scheduleToken++;
            updateMetrics();
            return droppedFrames;
        }
    }

    public void clear(String sessionId) {
        BufferState state = sessionBuffers.remove(sessionId);
        if (state != null) {
            synchronized (state) {
                totalBufferedFrames.addAndGet(-state.frames.size());
            }
            updateMetrics();
        }
    }

    public long idleTimeoutMillis() {
        return idleTimeoutMillis;
    }

    public int maxBufferedFrames() {
        return maxBufferedFrames;
    }

    private void updateMetrics() {
        metricsService.updateBufferState(sessionBuffers.size(), totalBufferedFrames.get());
    }

    private static final class BufferState {
        private ClientStreamChunk envelope = ClientStreamChunk.getDefaultInstance();

        private ClientStreamChunk chunk() {
            return envelope.toBuilder().addAllFrames(frames).build();
        }

        private List<LandmarkFrame> frames = new ArrayList<>();
        private long lastUpdatedAtMillis;
        private long scheduleToken;
    }
}
