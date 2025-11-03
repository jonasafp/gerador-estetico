// função que gera um tema proceduralmente (cores harmônicas + fonte)
const palettes = [
  { name: "Aurora", hue: 200 },
  { name: "Sunset", hue: 12 },
  { name: "Forest", hue: 125 },
  { name: "Candy", hue: 320 },
  { name: "Ocean", hue: 190 },
  { name: "Sand", hue: 40 }
];

const fonts = [
  "Inter, sans-serif",
  "Poppins, sans-serif",
  "Raleway, sans-serif",
  "Orbitron, sans-serif",
  "Playfair Display, serif",
  "Space Grotesk, sans-serif"
];

function hsl(h, s, l) {
  return `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

export function generateTheme(mode = "light") {
  const base = palettes[Math.floor(Math.random() * palettes.length)];
  const hue = base.hue + randomRange(-20, 20);
  const sat = 55 + randomRange(0, 20);
  const light = mode === "dark" ? 35 + randomRange(-6, 6) : 45 + randomRange(-6, 6);

  const primary = hsl(hue, sat, light);
  const secondary = hsl((hue + 40) % 360, Math.max(30, sat - 10), Math.min(90, light + 15));
  const accent = hsl((hue + 210) % 360, 70, mode === "dark" ? 55 : 50);
  const background = mode === "dark" ? hsl(hue, 10, 9) : hsl(hue, 8, 98);
  const text = mode === "dark" ? "#F5F5F5" : "#0F172A";

  const fontFamily = fonts[Math.floor(Math.random() * fonts.length)];

  return {
    id: String(Math.floor(Math.random() * 1e9)),
    name: `${base.name} ${Math.floor(Math.random() * 1000)}`,
    mode,
    colors: { primary, secondary, accent, background, text },
    typography: { fontFamily, baseSize: 16 + Math.floor(Math.random() * 3) },
    borderRadius: `${4 + Math.floor(Math.random() * 12)}px`,
    shadow: `0 ${Math.floor(Math.random() * 10)}px ${Math.floor(Math.random() * 20)}px rgba(0,0,0,0.12)`,
    animation: ["fade", "slide", "pulse", "glow"][Math.floor(Math.random() * 4)]
  };
}

// default export for convenience
export default generateTheme;
