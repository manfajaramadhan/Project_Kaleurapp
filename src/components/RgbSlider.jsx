function RGBSlider({ value, setValue, color }) {
  return (
    <input
      type="range"
      min="0"
      max="255"
      value={value}
      onChange={(e) => setValue(Number(e.target.value))}
      className={`slider ${color}`}
    />
  );
}

export default RGBSlider;
