import { useState } from "react";
import ColorPicker from "./components/ColorPicker";
import OpacityControl from "./components/OpacityControl";
import ColorPreview from "./components/ColorPreview";
import ColorPalette from "./components/ColorPalette";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  const [r, setR] = useState(0);
  const [g, setG] = useState(0);
  const [b, setB] = useState(0);
  const [opacity, setOpacity] = useState(1);

  return (
    <>
      <Header />
      <div className="kaleur-title">
        <img src="/favicon.svg" alt="logo" className="kaleur-icon" />
        <h1 className="henny-penny-regular">
          <b>Kaleur</b>
        </h1>
      </div>
      <div className="container">
        <ColorPicker r={r} g={g} b={b} setR={setR} setG={setG} setB={setB} />
        <OpacityControl opacity={opacity} setOpacity={setOpacity} />
        <ColorPreview r={r} g={g} b={b} opacity={opacity} />
      </div>
      <div className="container2">
        <ColorPalette r={r} g={g} b={b} />
      </div>
      <Footer />
    </>
  );
}

export default App;
