/**
 * Reads the pop palette from CSS variables at call time, so the web-shooter
 * canvas stays in step with the page theme.
 */
const hexToRgb = (hex) => {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return null;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
};

export const rgba = ([r, g, b], alpha) =>
  `rgba(${r}, ${g}, ${b}, ${alpha})`;

export const spideyColors = () => {
  const cs = getComputedStyle(document.documentElement);
  const red =
    cs.getPropertyValue("--pop-red").trim() || "#ff4b3e";
  const blue =
    cs.getPropertyValue("--pop-blue").trim() || "#93b2ff";
  return {
    red,
    blue,
    redRGB: hexToRgb(red) ?? [255, 75, 62],
    blueRGB: hexToRgb(blue) ?? [147, 178, 255],
  };
};