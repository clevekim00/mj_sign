import { profiles, streamQuery, type BridgeEvent, type Profile } from "./input";
import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import * as $proto from "../proto/landmark";

// 1. WebSocket Bridge Service
export class SignBridgeClient {
  private socket: WebSocket | null = null;
  private onMessageCallback: (data: BridgeEvent) => void = () => {};
  private onErrorCallback: (err: any) => void = () => {};
  private onOpenCallback: () => void = () => {};
  private onCloseCallback: () => void = () => {};
  private chunkSequence = 0;
  private segmentId = '';

  connect(url?: string, profile: Profile = profiles[0]) {
    this.segmentId = crypto.randomUUID();
    const scheme = window.location.protocol === "https:" ? "wss" : "ws";
    const bridgeHost = import.meta.env.VITE_SIGN_BRIDGE_HOST || "127.0.0.1:8080";
    const bridgeUrl = url
      ?? `${scheme}://${bridgeHost}/ws/sign?${streamQuery(profile)}`;
    console.log(`Attempting to connect to Bridge: ${bridgeUrl}`);
    try {
      this.socket = new WebSocket(bridgeUrl);
      this.socket.binaryType = "arraybuffer";

      this.socket.onopen = () => {
        console.log("%c BRIDGE CONNECTED ", "background: #22c55e; color: #fff; font-weight: bold;");
        this.onOpenCallback();
      };
    } catch (e: any) {
      console.error("Critical: WebSocket Creation Failed", e);
      this.onErrorCallback(e);
      return;
    }

    this.socket.onerror = (error) => {
      console.error("%c BRIDGE ERROR ", "background: #ef4444; color: #fff; font-weight: bold;", error);
      this.onErrorCallback(error);
    };

    this.socket.onmessage = (event) => {
      if (typeof event.data === "string") {
        try {
          this.onMessageCallback(JSON.parse(event.data));
        } catch (e) {
          console.warn("Failed to parse JSON result", e);
        }
      }
    };

    this.socket.onclose = (event) => {
      console.log(`Bridge connection closed. Code: ${event.code}, Reason: ${event.reason}`);
      this.onCloseCallback();
    };
  }

  onResult(callback: (data: BridgeEvent) => void) {
    this.onMessageCallback = callback;
  }

  onError(callback: (err: any) => void) {
    this.onErrorCallback = callback;
  }

  onOpen(callback: () => void) {
    this.onOpenCallback = callback;
  }

  onClose(callback: () => void) {
    this.onCloseCallback = callback;
  }

  sendLandmarks(sessionId: string, landmarks: any[]) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return false;
    this.chunkSequence += 1;
    const capturedAt = Date.now();

    const chunk = $proto.mj.sign.ClientStreamChunk.create({
      sessionId: sessionId,
      frames: landmarks.map(lm => ({
        timestampMs: lm.timestampMs ?? capturedAt,
        leftHand: (lm.left ?? []).map((point: any) => ({ x: point.x, y: point.y, z: point.z })),
        rightHand: (lm.right ?? []).map((point: any) => ({ x: point.x, y: point.y, z: point.z })),
        pose: lm.pose ?? [],
        faceContour: lm.faceContour ?? [],
      })),
      chunkSequence: this.chunkSequence,
      chunkId: crypto.randomUUID(),
      segmentId: this.segmentId,
      endOfSegment: false,
      sentAtMs: capturedAt,
      schemaVersion: "mj.sign.ClientStreamChunk/v2",
    });

    const buffer = $proto.mj.sign.ClientStreamChunk.encode(chunk).finish();
    this.socket.send(buffer as any);
    return true;
  }

  endSegment(sessionId: string) {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return false;
    this.chunkSequence += 1;
    const chunk = $proto.mj.sign.ClientStreamChunk.create({
      sessionId,
      frames: [],
      chunkSequence: this.chunkSequence,
      chunkId: crypto.randomUUID(),
      segmentId: this.segmentId,
      endOfSegment: true,
      sentAtMs: Date.now(),
      schemaVersion: "mj.sign.ClientStreamChunk/v2",
    });
    this.socket.send($proto.mj.sign.ClientStreamChunk.encode(chunk).finish() as any);
    this.segmentId = crypto.randomUUID();
    return true;
  }

  disconnect() {
    if (this.socket) {
      this.socket.onopen = this.socket.onmessage = this.socket.onerror = this.socket.onclose = null;
      this.socket.close();
    }
    this.segmentId = '';
    this.socket = null;
    this.chunkSequence = 0;
  }
}

// 2. ML Inference Service (MediaPipe)
export class SignMLService {
  private handLandmarker: HandLandmarker | null = null;

  private loading?: Promise<void>;
  private revision = 0;

  async init() {
    if (!this.loading) this.loading = this.load(this.revision).finally(() => { this.loading = undefined; });
    return this.loading;
  }

  close() {
    this.revision++;
    this.handLandmarker?.close();
    this.handLandmarker = null;
  }

  private async load(revision: number) {
    if (this.handLandmarker) return;
    const vision = await FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.34/wasm"
    );
    const create = (delegate: "GPU" | "CPU") => HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
        delegate
      },
      runningMode: "VIDEO",
      numHands: 2
    });
    const model = await create("GPU").catch(() => create("CPU"));
    if (revision !== this.revision) model.close();
    else this.handLandmarker = model;
  }

  detect(video: HTMLVideoElement, timestamp: number) {
    if (!this.handLandmarker) return null;
    return this.handLandmarker.detectForVideo(video, timestamp);
  }
}
