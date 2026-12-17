import initRive, { type StateMachineInstance, type ViewModelInstance } from "@rive-app/canvas-advanced";
import wasm from "@rive-app/canvas-advanced/rive.wasm?url";

// In source order in docs/design/pholo/triangle-rig/scene.rml. Local exports can omit timeline names.
export const timelines = {
  greeting: [0, 150], idle: [1, 240], look: [2, 82], talk: [3, 120],
  celebrate: [4, 105], point: [5, 108], gentleWave: [6, 118], blink: [7, 18],
  wavePose: [8, 1], pointPose: [9, 1], thumbsPose: [10, 1], thinkingPose: [11, 1],
  gentleLook: [13, 82],
} as const;
export type Timeline = keyof typeof timelines;

export async function loadPholo(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const [rive, bytes] = await Promise.all([
    initRive({ locateFile: () => wasm }),
    fetch(new URL("../../rig/pholo-rig.riv", document.baseURI), { signal }).then(response => {
      if (!response.ok) throw new Error("Could not load Pholo’s artwork.");
      return response.arrayBuffer();
    }),
  ]);
  signal.throwIfAborted();
  const file = await rive.load(new Uint8Array(bytes), undefined, false);
  if (signal.aborted) {
    file.unref();
    signal.throwIfAborted();
  }

  const renderer = rive.makeRenderer(canvas);
  let artboard = file.artboardByName("Pholo");
  let machine: StateMachineInstance | undefined;
  let actions: ViewModelInstance | undefined;
  let pending: Timeline | undefined;
  let introRemaining = 0;
  let remaining = 0;
  let frame = 0;
  let previousTime: number | undefined;
  let speed = 1;
  let visible = true;

  function draw() {
    renderer.beginFrame();
    renderer.save();
    renderer.align(rive.Fit.contain, rive.Alignment.center, {
      minX: 0, minY: 0, maxX: canvas.width, maxY: canvas.height,
    }, artboard.bounds);
    artboard.draw(renderer);
    renderer.restore();
    rive.resolveAnimationFrame();
  }

  function resize() {
    const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    if (!size || (size === canvas.width && size === canvas.height)) return;
    canvas.width = canvas.height = size;
    draw();
  }

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
  }

  function tick(timestamp: number) {
    frame = 0;
    if (!machine || !visible || document.hidden) return;
    const elapsed = previousTime === undefined ? 0 : Math.min(0.05, (timestamp - previousTime) / 1000);
    previousTime = timestamp;
    if (introRemaining > 0) {
      introRemaining = Math.max(0, introRemaining - elapsed);
      machine.advanceAndApply(elapsed);
      draw();
      frame = requestAnimationFrame(tick);
      return;
    }
    if (pending) {
      actions!.trigger(pending).trigger();
      pending = undefined;
    }
    const step = Math.min(elapsed * speed, remaining);
    remaining -= step;
    machine.advanceAndApply(step);
    draw();
    if (remaining > 0) frame = requestAnimationFrame(tick);
    else {
      previousTime = undefined;
    }
  }

  function resumeIfVisible() {
    stopFrame();
    if (remaining > 0 && visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function resetMachine() {
    stopFrame();
    pending = undefined;
    introRemaining = 0;
    remaining = 0;
    machine?.delete();
    machine = undefined;
    actions?.unref();
    actions = undefined;
  }

  function show(timeline?: Timeline, play = false) {
    if (play && timeline) {
      if (!machine) {
        actions = file.viewModelByName("Pholo actions").instance();
        machine = new rive.StateMachineInstance(artboard.stateMachineByName("Pholo motion"), artboard);
        machine.bindViewModelInstance(actions);
        machine.advanceAndApply(0);
        // This export carries Rive’s splash, visible for about 2.25 seconds.
        // Queue the chosen action so it plays in full after the splash.
        introRemaining = 2.3;
      }
      pending = timeline;
      // Include the authored entry and exit blends and leave a frame for each transition.
      remaining = timelines[timeline][1] / 60 + 0.35;
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick);
      return;
    }

    resetMachine();
    artboard.delete();
    artboard = file.artboardByName("Pholo");
    if (timeline) {
      const animation = artboard.animationByIndex(timelines[timeline][0]);
      const pose = new rive.LinearAnimationInstance(animation, artboard);
      pose.advance(0);
      pose.apply(1);
      pose.delete();
    }
    artboard.advance(0);
    draw();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    resumeIfVisible();
  });
  const resizeObserver = new ResizeObserver(resize);
  observer.observe(canvas);
  resizeObserver.observe(canvas);
  document.addEventListener("visibilitychange", resumeIfVisible);
  resize();
  show();

  return {
    show,
    setSpeed(value: number) { speed = value; },
    dispose() {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", resumeIfVisible);
      resetMachine();
      artboard.delete();
      renderer.delete();
      file.unref();
    },
  };
}
