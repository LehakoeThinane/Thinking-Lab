import type { RefObject } from "react";
import type { Timeline } from "./pholo-player";
import { motionFor, resting, type Pose } from "./painted-motion";

const assets = "../../rig/painted/";
const shoulder = { x: 840, y: 648 };

export const paintedPivots = [
  { name: "Body", x: 280, y: 490 },
  { name: "Wave shoulder", x: shoulder.x * 570 / 1254, y: shoulder.y * 570 / 1254 },
];

export function PaintedPholo({ stage }: { stage: RefObject<SVGSVGElement | null> }) {
  return (
    <svg ref={stage} viewBox="0 0 1254 1254" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="pholo-eye" cx="38%" cy="32%" r="70%">
          <stop stopColor="#fcf3d9" />
          <stop offset=".76" stopColor="#ede0be" />
          <stop offset="1" stopColor="#b99b6b" />
        </radialGradient>
        <radialGradient id="pholo-pupil" cx="29%" cy="25%" r="70%">
          <stop stopColor="#473321" />
          <stop offset="1" stopColor="#25170f" />
        </radialGradient>
        <radialGradient id="pholo-blush">
          <stop stopColor="#f28037" stopOpacity=".74" />
          <stop offset=".82" stopColor="#f28037" stopOpacity=".57" />
          <stop offset="1" stopColor="#f28037" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pholo-ground">
          <stop stopColor="#624330" stopOpacity=".21" />
          <stop offset="1" stopColor="#624330" stopOpacity="0" />
        </radialGradient>
        <clipPath id="pholo-mouth-clip"><path data-part="mouth-clip" /></clipPath>
      </defs>
      <ellipse cx="662" cy="1190" rx="345" ry="48" fill="url(#pholo-ground)" />
      <g data-part="body">
        <g transform={`translate(${shoulder.x} ${shoulder.y})`}>
          <image data-part="arm" href={assets + "arm-rest.webp"} x="-35" y="-37" width="209" height="229" />
        </g>
        <image href={assets + "body.webp"} width="1254" height="1254" />
        <g stroke="#432819" strokeLinecap="round" fill="none">
          <path d="M510 286 Q532 247 571 246" strokeWidth="12" />
          <path d="M650 246 Q672 216 698 231" strokeWidth="10" />
        </g>
        <ellipse cx="521" cy="493" rx="43" ry="38" fill="url(#pholo-blush)" />
        <ellipse cx="814" cy="415" rx="31" ry="34" fill="url(#pholo-blush)" />
        {[[570, 381, 74, 76, 41, 49, 33], [733, 333, 53, 69, 33, 45, 24]].map(([x,y,rx,ry,px,py,offset], index) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(-14)`}>
            <g data-part={`eye-${index}`}>
              <ellipse rx={rx} ry={ry} fill="url(#pholo-eye)" stroke="#55402b" strokeWidth="5" />
              <clipPath id={`pholo-lid-${index}`}><ellipse rx={rx} ry={ry} /></clipPath>
              <g clipPath={`url(#pholo-lid-${index})`}>
                <g data-part={`gaze-${index}`} transform={`translate(${offset} -8)`}>
                  <ellipse rx={px} ry={py} fill="url(#pholo-pupil)" />
                  <ellipse cx={-px! * .32} cy={-py! * .43} rx={px! * .28} ry={px! * .28} fill="#fff6da" />
                </g>
              </g>
            </g>
          </g>
        ))}
        <path data-part="smile" d="M643 465 Q687 493 747 442" fill="none" stroke="#542b1a" strokeWidth="8" strokeLinecap="round" />
        <ellipse data-part="tongue" cx="697" cy="532" rx="31" ry="19" fill="#d97553" clipPath="url(#pholo-mouth-clip)" />
      </g>
    </svg>
  );
}

const armFrames = [
  { file: "arm-rest.webp", x: -35, y: -37, width: 209, height: 229, angle: 12 },
  { file: "arm-up.webp", x: -35, y: -187, width: 232, height: 234, angle: 0 },
  { file: "arm-out.webp", x: -37, y: -183, width: 242, height: 230, angle: 0 },
] as const;

type PaintedPlayer = {
  show: (timeline?: Timeline, play?: boolean) => void;
  setSpeed: (value: number) => void;
  dispose: () => void;
};

export async function loadPaintedPholo(svg: SVGSVGElement, signal: AbortSignal): Promise<PaintedPlayer> {
  await Promise.all(["body.webp", ...armFrames.map(frame => frame.file)].map(async name => {
    const asset = new Image();
    asset.src = assets + name;
    await asset.decode();
  }));
  signal.throwIfAborted();

  const part = (name: string) => svg.querySelector(`[data-part="${name}"]`)!;
  const body = part("body");
  const arm = part("arm");
  const smile = part("smile");
  const mouthClip = part("mouth-clip");
  const tongue = part("tongue");
  const eyes = [part("eye-0"), part("eye-1")];
  const pupils = [part("gaze-0"), part("gaze-1")];
  let current = resting;
  let speed = 1;
  let frame = 0;
  let elapsed = 0;
  let previous: number | undefined;
  let motion: ReturnType<typeof motionFor> | undefined;
  let visible = true;
  let frameIndex = -1;

  function draw(pose: Pose) {
    current = pose;
    body.setAttribute("transform", `translate(0 ${pose.lift}) rotate(${pose.tilt} 620 1080)`);
    eyes.forEach(eye => eye.setAttribute("transform", `scale(1 ${pose.blink})`));
    pupils.forEach((pupil, index) => pupil.setAttribute("transform", `translate(${(index ? 15 : 23) + pose.gaze * (index ? .75 : 1)} -8)`));
    const opening = pose.smile * 48;
    const mouth = pose.smile < .05 ? "M643 465 Q687 493 747 442" : `M643 465 Q687 493 747 442 Q727 ${472 + opening} 695 ${476 + opening} Q661 ${484 + opening} 643 465Z`;
    smile.setAttribute("d", mouth);
    mouthClip.setAttribute("d", mouth);
    tongue.setAttribute("cy", String(481 + opening));
    tongue.setAttribute("opacity", String(Math.max(0, (pose.smile - .32) * 1.4)));
    smile.setAttribute("fill", pose.smile < .05 ? "none" : "#542b1a");

    const next = pose.arm >= 1.4 ? 2 : pose.arm >= .90 ? 1 : 0;
    const painting = armFrames[next]!;
    if (next !== frameIndex) {
      arm.setAttribute("href", assets + painting.file);
      arm.setAttribute("x", String(painting.x));
      arm.setAttribute("y", String(painting.y));
      arm.setAttribute("width", String(painting.width));
      arm.setAttribute("height", String(painting.height));
      frameIndex = next;
    }
    const angle = next === 0 ? -Math.min(pose.arm, .88) * 113 : (pose.arm - (next === 1 ? 1 : 1.6)) * -15;
    arm.setAttribute("transform", `rotate(${angle + painting.angle})`);
  }

  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = undefined;
  }

  function tick(now: number) {
    frame = 0;
    if (!motion || !visible || document.hidden) return;
    elapsed += previous === undefined ? 0 : Math.min(48, now - previous) * speed;
    previous = now;
    draw(motion.poseAt(elapsed));
    if (elapsed >= motion.duration) motion = undefined;
    else frame = requestAnimationFrame(tick);
  }

  function resume() {
    if (motion && visible && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }

  function visibilityChanged() {
    pause();
    resume();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    visibilityChanged();
  });
  observer.observe(svg);
  document.addEventListener("visibilitychange", visibilityChanged);
  draw(resting);

  return {
    show(timeline, play = false) {
      pause();
      elapsed = 0;
      motion = timeline ? motionFor(timeline, current) : undefined;
      if (play && motion) resume();
      else {
        draw(motion?.poseAt(motion.duration) ?? resting);
        motion = undefined;
      }
    },
    setSpeed(value) { speed = value; },
    dispose() {
      pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibilityChanged);
    },
  };
}
