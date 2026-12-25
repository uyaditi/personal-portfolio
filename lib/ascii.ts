// Brightness ramp, darkest → brightest.
export const RAMP = ' .:-=+*#%@'
const FONT = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

/**
 * Draws one character per cell onto `ctx`, picked by that cell's brightness in
 * `data` (the red channel of a cols × rows image). Brighter cells get denser
 * characters and higher opacity.
 *
 * `levels` optionally replaces the ramp with several characters per brightness
 * level (darkest first); each cell then picks one of them by its position, so
 * the texture varies but stays put from frame to frame.
 */
export function drawAscii(
  ctx: CanvasRenderingContext2D,
  data: Uint8ClampedArray,
  cols: number,
  rows: number,
  cellW: number,
  cellH: number,
  levels: string[] = RAMP.split(''),
) {
  ctx.font = `${cellH - 1}px ${FONT}`
  ctx.textBaseline = 'top'

  // Group cells by brightness level so fillStyle changes only a few times per frame.
  const positions: number[][] = Array.from({ length: levels.length }, () => [])
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const lum = data[(row * cols + col) * 4] / 255
      const idx = Math.min(levels.length - 1, Math.floor(lum * levels.length))
      if (idx === 0) continue
      positions[idx].push(col, row)
    }
  }
  for (let idx = 1; idx < levels.length; idx++) {
    const pos = positions[idx]
    const chars = levels[idx]
    if (!pos.length) continue
    ctx.fillStyle = `rgba(205,205,210,${0.25 + (0.75 * idx) / (levels.length - 1)})`
    for (let i = 0; i < pos.length; i += 2) {
      const char = chars.length === 1 ? chars : chars[(pos[i] * 7 + pos[i + 1] * 13) % chars.length]
      ctx.fillText(char, pos[i] * cellW, pos[i + 1] * cellH)
    }
  }
}
