/** Shared fit-to-width scaling for the fixed 960×540 bench stage. */
export const STAGE_W = 960;
export const STAGE_H = 540;

/** Below this scale the bench is phone-sized: pins and labels need help. */
export const PHONE_SCALE_MAX = 0.6;

export function stageScale(canvas) {
  return canvas.clientWidth / STAGE_W;
}

/** Scale the stage to the canvas width and publish the scale for CSS sizing. */
export function fitStage(canvas, stage) {
  if (!canvas || !stage) return;
  const s = stageScale(canvas);
  stage.style.transform = `scale(${s})`;
  canvas.style.setProperty("--stage-scale", String(s));
}

export function isPhoneScale(canvas) {
  return stageScale(canvas) < PHONE_SCALE_MAX;
}
