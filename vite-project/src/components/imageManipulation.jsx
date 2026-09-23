import React, { useState } from "react";
import hero from "../assets/hero.png";

function ImageManipulation() {
  const [catheight, setcatheight] = useState(200);
  const [catwidth, setcawidth] = useState(200);

  const [red, setRed] = useState(0);
  const [blue, setblue] = useState(0);
  const [green, setgreen] = useState(0);

  function setheight() {
    setcatheight(400);
  }

  function setwidth() {
    setcawidth(400);
  }

  function changebg() {
    setRed(Math.random() * 256);
    setblue(Math.random() * 256);
    setgreen(Math.random() * 256);
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Image Manipulation</h2>

      <div
        style={{
          height: "500px",
          width: "500px",
          border: "2px solid red",
          margin: "20px auto",
          backgroundColor: `rgb(${red}, ${green}, ${blue})`,
        }}
      >
        <img src={hero} height={catheight} width={catwidth} />
      </div>

      <div>
        <button onClick={setheight}>Increase Height</button>

        <button onClick={setwidth}>Increase Width</button>

        <button onClick={changebg}>Change Background Color</button>
      </div>
    </div>
  );
}

export default ImageManipulation;
