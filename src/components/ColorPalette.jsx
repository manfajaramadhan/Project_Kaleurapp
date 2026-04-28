import { generateShades } from "../utils/color";

function ColorPalette({ r, g, b }) {
  const shades = generateShades(r, g, b);

  const getTextColor = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });

    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    return luminance > 0.5 ? "#000" : "#fff";
  };

  return (
    <div className="palette">
      {shades.map((shade) => {
        const textColor = getTextColor(shade.rgb);

        return (
          <div
            key={shade.level}
            className="color-card"
            style={{
              backgroundColor: shade.hex,
              color: textColor,
            }}
            onClick={() => navigator.clipboard.writeText(shade.hex)}
          >
            <span className="level">{shade.level}</span>
            <span className="hex quicksand">{shade.hex}</span>
          </div>
        );
      })}
    </div>
  );
}

export default ColorPalette;
