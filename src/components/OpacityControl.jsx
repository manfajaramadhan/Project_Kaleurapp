function OpacityControl({ opacity, setOpacity }) {
  return (
    <div className="column">
      <label for="css" className="quicksand" style={{ fontSize: 15 }}>
        ALGORITHM
      </label>
      <select id="css" name="css" className="selectcss quicksand">
        <option value="tailwind">TAILWIND CSS</option>
        <option value="reduxui">REDUX UI</option>
        <option value="ant">ANT DESIGN</option>
      </select>
      <br />
      <div className="quicksand" style={{ fontSize: 15, marginBottom: 15 }}>
        CONTRAST SHIFT
      </div>
      <div className="opacity-text">{Math.round(opacity * 100)}</div>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={opacity}
        onChange={(e) => setOpacity(Number(e.target.value))}
        className="slider"
        style={{
          background: `linear-gradient(to right, black ${opacity * 100}%, #ccc ${opacity * 100}%)`,
        }}
      />
    </div>
  );
}

export default OpacityControl;
