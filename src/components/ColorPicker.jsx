import RGBSlider from "./RgbSlider";

function ColorPicker({ r, g, b, setR, setG, setB }) {
  const getHex = () => {
    return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
  };

  return (
    <div className="column">
      <div className="flex-row">
        <div
          className="preview-circle"
          style={{ backgroundColor: `rgb(${r},${g},${b})` }}
        ></div>
        <h1 className="hex quicksand">{getHex()}</h1>
      </div>

      <div className="rgb-values">
        <span>R: {r}</span>
        <span>G: {g}</span>
        <span>B: {b}</span>
      </div>

      <RGBSlider value={r} setValue={setR} color="red" />
      <RGBSlider value={g} setValue={setG} color="green" />
      <RGBSlider value={b} setValue={setB} color="blue" />
    </div>
  );
}

export default ColorPicker;
