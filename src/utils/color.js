export function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("")
  );
}

// campur warna dengan putih (tint)
function mixWithWhite(r, g, b, factor) {
  return [
    r + (255 - r) * factor,
    g + (255 - g) * factor,
    b + (255 - b) * factor,
  ];
}

// campur warna dengan hitam (shade)
function mixWithBlack(r, g, b, factor) {
  return [r * (1 - factor), g * (1 - factor), b * (1 - factor)];
}

export function generateShades(r, g, b) {
  const steps = {
    50: 0.9,
    100: 0.8,
    200: 0.6,
    300: 0.4,
    400: 0.2,
    500: 0,
    600: 0.1,
    700: 0.25,
    800: 0.4,
    900: 0.55,
  };

  const shades = [];

  Object.entries(steps).forEach(([key, value]) => {
    let newColor;

    if (key <= 500) {
      newColor = mixWithWhite(r, g, b, value);
    } else {
      newColor = mixWithBlack(r, g, b, value);
    }

    shades.push({
      level: key,
      rgb: newColor,
      hex: rgbToHex(...newColor),
    });
  });

  return shades;
}
