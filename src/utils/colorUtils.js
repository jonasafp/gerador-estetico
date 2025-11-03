// helpers leves para manipular cores (placeholder, expandir depois)
export function hexToRgb(hex) {
  if (!hex) return null;
  const h = hex.replace("#", "");
  const bigint = parseInt(h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r}, ${g}, ${b}`;
}
