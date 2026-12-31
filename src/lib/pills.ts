// Shared by the server render and the browser, so the first tray needs no JavaScript.
const COLUMNS = 7;
const ROWS = 4;
const CELL = 100;

export const TRAY = { width: COLUMNS * CELL, height: ROWS * CELL };

/** Draws `count` pills on a jittered grid that keeps them from overlapping. */
export function drawPills(count: number, random: () => number = Math.random): string {
  const cells = Array.from({ length: COLUMNS * ROWS }, (_, i) => i);
  while (cells.length > count) cells.splice(Math.floor(random() * cells.length), 1);

  return cells
    .map((cell, i) => {
      const x = (cell % COLUMNS) * CELL + CELL / 2 + (random() - 0.5) * 18;
      const y = Math.floor(cell / COLUMNS) * CELL + CELL / 2 + (random() - 0.5) * 18;
      const angle = Math.round(random() * 180);
      const shape =
        random() < 0.6
          ? '<path class="fill-coral" d="M0-18h-20a18 18 0 0 0 0 36H0z"/><path class="fill-white" d="M0-18h20a18 18 0 0 1 0 36H0z"/>'
          : '<circle class="fill-white" r="25"/><path class="stroke-navy/25" stroke-width="2.5" d="M-15 0h30"/>';
      return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g transform="rotate(${angle})">${shape}</g><g class="mark" style="--i:${i}"><circle class="fill-navy" r="16"/><text class="fill-white" text-anchor="middle" dy="6" font-size="17" font-weight="600">${i + 1}</text></g></g>`;
    })
    .join("");
}
