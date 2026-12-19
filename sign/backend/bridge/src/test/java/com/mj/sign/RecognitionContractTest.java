package com.mj.sign;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class RecognitionContractTest {
    private final InferenceResponseMapper mapper = new InferenceResponseMapper(new BridgeMetricsService());

    @Test
    void incompleteAndInvalidRealResultsCannotBePromotedToFinalCandidates() {
        for (GpuInferenceResponse response : new GpuInferenceResponse[]{
                response(null, true, 0.9), response("wrong", true, 0.9),
                response("s", null, 0.9), response("s", true, 1.1),
                response("s", true, Double.NaN), response("s", true, null)}) {
            var result = mapper.map("s", response, InferenceContext.defaults());
            assertTrue(result.getText().startsWith("Model protocol error:"));
            assertEquals(0.0f, result.getConfidence());
        }
        var result = mapper.map("s", response("s", true, 0.9), InferenceContext.defaults());
        assertEquals("real", result.getEngineMode());
        assertEquals("hello", result.getText());
    }

    private GpuInferenceResponse response(String session, Boolean isFinal, Number score) {
        return new GpuInferenceResponse(session, "hello", isFinal, score, 1, "v1",
                null, null, null, null, null, "real");
    }
}
