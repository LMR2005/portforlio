/**
 * Shared geometry for the desktop hero portrait (particle canvas + static photo
 * fallback). The figure is anchored to the bottom-right corner of the hero so
 * the shoulders bleed off the right edge and the torso bleeds off the bottom
 * edge, while the head stays fully in view above the shoulder line.
 *
 * All measurements are fractions of the source image (1728 × 2304, aspect 0.75)
 * except `scale`, which is a multiple of the hero height.
 */
export const PORTRAIT_LAYOUT = {
  /** Image height as a multiple of the hero height. */
  scale: 1.36,
  /** Never let the image be wider than this fraction of the hero width. */
  maxWidthFactor: 0.78,
  /** Horizontal position (u, 0–1) of the figure's right-most shoulder edge. */
  contentRight: 0.95,
  /** Vertical position (v, 0–1) of the bottom of the figure's soft fade. */
  contentBottom: 0.85,
  /** How far (× image width) the figure bleeds past the hero's right edge. */
  bleedX: -0.04,
  /** How far (× image height) the figure bleeds past the hero's bottom edge. */
  bleedY: 0.02,
  /** Pivot row (v) for camera sway / 3D rotation — around the upper head. */
  pivotV: 0.31,
} as const;

export type PortraitLayout = {
  /** Rendered image height in px. */
  S: number;
  /** Centre x of the image in stage px. */
  cx: number;
  /** Top edge y of the image in stage px. */
  top: number;
  /** Pivot y used for 3D rotation / rings, in stage px. */
  pivotY: number;
};

export function computePortraitLayout(width: number, height: number, imageAspect: number): PortraitLayout {
  const { scale, maxWidthFactor, contentRight, contentBottom, bleedX, bleedY, pivotV } = PORTRAIT_LAYOUT;
  const S = Math.min(height * scale, (width * maxWidthFactor) / imageAspect);
  const figureW = S * imageAspect;
  const cx = width + bleedX * figureW - (contentRight - 0.5) * figureW;
  const top = height + bleedY * S - contentBottom * S;
  const pivotY = top + pivotV * S;
  return { S, cx, top, pivotY };
}
