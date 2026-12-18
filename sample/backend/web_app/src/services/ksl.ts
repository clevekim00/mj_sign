// Personal isolated-sign classifier. Compare hand shape and wrist trajectories in capture order.
type Point = { x: number; y: number; z: number };
export type HandFrame = { left: Point[]; right: Point[] };
type Sample = number[][];
export type Example = { word: string; sample: Sample };

export function describe(frames: HandFrame[]): Sample | null {
  if (frames.length < 8 || frames.length > 32) return null;
  const origins = new Map<string, Point>();
  const sample: Sample = [];
  for (const frame of frames) {
    const vector: number[] = [];
    if (!frame.left.length && !frame.right.length) return null;
    for (const side of ['left', 'right'] as const) {
      const hand = frame[side];
      if (!hand.length) {
        vector.push(...Array(67).fill(0));
        continue;
      }
      if (hand.length !== 21) return null;
      const wrist = hand[0];
      const scale = Math.hypot(hand[9].x - wrist.x, hand[9].y - wrist.y, hand[9].z - wrist.z);
      if (scale < 0.015) return null;
      const start = origins.get(side) ?? wrist;
      origins.set(side, start);
      vector.push(4, 8 * (wrist.x - start.x), 8 * (wrist.y - start.y), 3 * wrist.y);
      for (const point of hand) {
        vector.push((point.x - wrist.x) / scale, (point.y - wrist.y) / scale, (point.z - wrist.z) / scale);
      }
    }
    vector.push(frame.left.length && frame.right.length ? 6 * (frame.left[0].x - frame.right[0].x) : 0);
    if (!vector.every(Number.isFinite)) return null;
    sample.push(vector);
  }
  return sample;
}

// Dynamic time warping allows different signing speeds without losing frame order.
function distance(a: Sample, b: Sample) {
  let previous = Array<number>(b.length + 1).fill(Infinity);
  previous[0] = 0;
  for (const frame of a) {
    const row = [Infinity];
    for (let j = 0; j < b.length; j++) {
      let sum = 0;
      for (let k = 0; k < frame.length; k++) sum += (frame[k] - b[j][k]) ** 2;
      row.push(Math.sqrt(sum / frame.length) + Math.min(previous[j], previous[j + 1], row[j]));
    }
    previous = row;
  }
  return previous[b.length] / Math.max(a.length, b.length);
}

export function classify(sample: Sample, examples: Example[]): string | null {
  const scores = new Map<string, number>();
  for (const example of examples) {
    const best = scores.get(example.word) ?? Infinity;
    scores.set(example.word, Math.min(best, distance(sample, example.sample)));
  }
  const [first, second] = [...scores.entries()].sort((a, b) => a[1] - b[1]);
  // Experimental rejection thresholds, not calibrated probabilities.
  if (!first || first[1] > 0.17 || (second && second[1] - first[1] < 0.035)) return null;
  return first[0];
}
