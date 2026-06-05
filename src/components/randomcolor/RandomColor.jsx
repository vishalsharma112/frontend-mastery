import React, { useState } from "react";
import styles from "./RandomColor.module.css";

const RandomColor = () => {
  const [color, setColor] = useState("#ff0000");
  const [mode, setMode] = useState("HEX");

  const getRandomRGB = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return { r, g, b };
  };

  const rgbToString = ({ r, g, b }) => `rgb(${r}, ${g}, ${b})`;

  const rgbToHex = ({ r, g, b }) =>
    "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");

  const getLuminance = (r, g, b) => {
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const isDarkColor = (color) => {
    if (color.startsWith("#")) {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      return getLuminance(r, g, b) < 140;
    }

    if (color.startsWith("rgb")) {
      const [r, g, b] = color.match(/\d+/g).map(Number);
      return getLuminance(r, g, b) < 140;
    }

    return true;
  };

  const hexHandler = () => {
    setMode("HEX");
    const rgb = getRandomRGB();
    setColor(rgbToHex(rgb));
  };

  const rgbHandler = () => {
    setMode("RGB");
    const rgb = getRandomRGB();
    setColor(rgbToString(rgb));
  };

  const randomHandler = () => {
    const rgb = getRandomRGB();
    const formats = ["HEX", "RGB"];
    const selected = formats[Math.floor(Math.random() * formats.length)];

    setMode(selected);
    setColor(selected === "HEX" ? rgbToHex(rgb) : rgbToString(rgb));
  };

  const isDark = isDarkColor(color);

  return (
    <div className={styles.wrapper} style={{ backgroundColor: color }}>
      <div className={styles.card}>
        <div className={styles.buttonGroup}>
          <button onClick={hexHandler}>HEX</button>
          <button onClick={rgbHandler}>RGB</button>
          <button onClick={randomHandler}>RANDOM</button>
        </div>

        <div className={styles.info} style={{ color: isDark ? "white" : "black" }}>
          <h2>{mode} COLOR</h2>
          <h1>{color}</h1>
        </div>
      </div>
    </div>
  );
};

export default RandomColor;