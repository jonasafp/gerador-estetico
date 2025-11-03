// função util para criar link do Google Fonts (se usarmos fontes do Google)
// por ora retornamos uma string que pode ser colocada no head via index.html
export function googleFontLink(family) {
  if (!family) return "";
  const name = family.split(",")[0].replace(/['"]/g, "").trim();
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@400;600;700&display=swap`;
  return url;
}
