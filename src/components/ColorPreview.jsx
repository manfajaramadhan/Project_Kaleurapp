function ColorPreview({ r, g, b, opacity }) {
  return (
    <div className="column">
      <div
        className="big-color-box"
        style={{
          backgroundColor: `rgb(${r},${g},${b})`,
          opacity: opacity,
        }}
      ></div>
    </div>
  );
}

export default ColorPreview;
