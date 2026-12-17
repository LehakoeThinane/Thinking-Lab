import type { Timeline } from "./pholo-player";

export const resting = { gaze: 0, blink: 1, smile: 0, tilt: 0, lift: 0, arm: 0 };
export type Pose = typeof resting;
type Key = readonly [ms: number, pose: Partial<Pose>];

const scenes: Record<Timeline, readonly Key[]> = {
  greeting: [[120, { gaze: 10 }], [230, { blink: .08, tilt: -.7 }], [320, { gaze: 10, tilt: 1.2, arm: .18 }],
    [525, { gaze: 13, smile: .88, tilt: 2.2, arm: 1 }], [685, { gaze: 12, smile: .9, tilt: 1.8, arm: 1.82 }],
    [835, { gaze: 12, smile: .85, tilt: 1.5, arm: 1.05 }], [995, { smile: .72, arm: 1.55 }],
    [1160, { smile: .55, arm: 1.05 }], [1490, { smile: .10, arm: .05 }], [1710, {}]],
  gentleWave: [[240, { gaze: 5, smile: .23, arm: .27 }], [420, { gaze: 5, smile: .25, arm: .42 }],
    [650, { gaze: 3, arm: .25 }], [850, { arm: .39 }], [1190, {}]],
  idle: [[1180, { tilt: .7, gaze: 3 }], [2000, { tilt: -.5 }], [3160, { blink: .06 }], [3240, {}], [3870, {}]],
  blink: [[65, { blink: .07 }], [165, {}]],
  look: [[95, { gaze: 15 }], [310, { gaze: 16, tilt: 2.8 }], [660, { gaze: 16, tilt: 2.7 }], [1060, {}]],
  gentleLook: [[120, { gaze: 7 }], [590, { gaze: 7 }], [900, {}]],
  talk: [[180, { smile: .48, tilt: .7 }], [420, { smile: .1 }], [590, { smile: .64, tilt: -.8 }],
    [830, { smile: .22 }], [1060, { smile: .57, tilt: .6 }], [1250, {}]],
  celebrate: [[145, { tilt: -2, smile: .2 }], [390, { lift: -44, tilt: 1.4, smile: .94, arm: .62 }],
    [585, { smile: .8, arm: .22 }], [820, { lift: -26, smile: .88, arm: .63 }], [1020, { smile: .6 }], [1280, {}]],
  point: [[145, { gaze: 15 }], [440, { gaze: 16, tilt: 1.6, arm: .67 }], [880, { gaze: 16, tilt: 1.6, arm: .67 }], [1190, {}]],
  wavePose: [[0, { gaze: 10, smile: .7, arm: 1 }]],
  pointPose: [[0, { gaze: 15, arm: .67 }]],
  thumbsPose: [[0, { gaze: 5, smile: .96, arm: 1 }]],
  thinkingPose: [[0, { gaze: -13, tilt: -1.5, smile: .08 }]],
};

export function motionFor(timeline: Timeline, from: Pose) {
  const keys: { at: number; pose: Pose }[] = [{ at: 0, pose: from }];
  for (const [at, target] of scenes[timeline]) keys.push({ at, pose: { ...resting, ...target } });
  const end = keys[keys.length - 1]!;
  return {
    duration: end.at,
    poseAt(time: number): Pose {
      const next = keys.findIndex(key => key.at > time);
      if (next <= 0) return end.pose;
      const a = keys[next - 1]!;
      const b = keys[next]!;
      const t = (time - a.at) / (b.at - a.at);
      const mix = t * t * (3 - 2 * t);
      function blend(key: keyof Pose) { return a.pose[key] + (b.pose[key] - a.pose[key]) * mix; }
      return { gaze: blend("gaze"), blink: blend("blink"), smile: blend("smile"), tilt: blend("tilt"), lift: blend("lift"), arm: blend("arm") };
    },
  };
}
