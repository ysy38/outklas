import QRCode from "qrcode";

/**
 * ISO/IEC 18004 QR Code matrix & vector SVG generator backed by the mature `qrcode` library
 * (Error Correction Level M) for guaranteed interoperability across mobile scanners.
 */
export function encodeQrMatrix(text: string): boolean[][] {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const grid: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      row.push(Boolean(qr.modules.get(r, c)));
    }
    grid.push(row);
  }
  return grid;
}

export function renderQrSvg(
  url: string,
  options: { sizePx?: number; quietZone?: number; fg?: string; bg?: string } = {},
): string {
  const matrix = encodeQrMatrix(url);
  const quiet = options.quietZone ?? 4;
  const dim = matrix.length + quiet * 2;
  const sizePx = options.sizePx ?? 108;
  const fg = options.fg ?? "#14150f";
  const bg = options.bg ?? "#ffffff";

  const rects: string[] = [];
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (matrix[r][c]) {
        rects.push(`<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`);
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="QR kod: ${url.replace(/"/g, "&quot;")}" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="${bg}"/><g fill="${fg}">${rects.join("")}</g></svg>`;
}
