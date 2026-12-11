import qrcode from 'qrcode-generator';

qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; // acentos y emojis

export type Ecc = 'L' | 'M' | 'Q' | 'H';
export interface QrMatrix { size: number; isDark: (row: number, col: number) => boolean }
const QUIET = 4; // margen en módulos

export function buildMatrix(data: string, ecc: Ecc): QrMatrix | null {
  try {
    const qr = qrcode(0, ecc);
    qr.addData(data);
    qr.make();
    return { size: qr.getModuleCount(), isDark: (r, c) => qr.isDark(r, c) };
  } catch {
    return null; // demasiado texto
  }
}

export function drawCanvas(canvas: HTMLCanvasElement, m: QrMatrix, fg: string, bg: string, px: number) {
  const total = m.size + QUIET * 2;
  const s = Math.max(1, Math.floor(px / total));
  canvas.width = canvas.height = s * total;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = fg;
  for (let r = 0; r < m.size; r++)
    for (let c = 0; c < m.size; c++)
      if (m.isDark(r, c)) ctx.fillRect((c + QUIET) * s, (r + QUIET) * s, s, s);
}

export function toSvg(m: QrMatrix, fg: string, bg: string): string {
  const total = m.size + QUIET * 2;
  let d = '';
  for (let r = 0; r < m.size; r++)
    for (let c = 0; c < m.size; c++)
      if (m.isDark(r, c)) d += `M${c + QUIET} ${r + QUIET}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="${bg}"/><path fill="${fg}" d="${d}"/></svg>`;
}
