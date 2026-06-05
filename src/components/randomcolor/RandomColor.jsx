import React, { useState } from "react";
import styles from "./RandomColor.module.css";

const RandomColor = () => {
  const [color, setColor] = useState("#ff0000");
  const [mode, setMode] = useState("HEX");

  const randomHandler = () => {
    setMode("RANDOM");

    const colors = [
      "red",
      "green",
      "blue",
      "yellow",
      "orange",
      "purple",
      "pink",
      "black",
      "gray",
    ];

    const c = colors[Math.floor(Math.random() * colors.length)];
    setColor(c);
  };

  const rgbHandler = () => {
    setMode("RGB");

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    setColor(`rgb(${r}, ${g}, ${b})`);
  };

  const hexHandler = () => {
    setMode("HEX");

    const chars = "0123456789abcdef";
    let str = "#";

    for (let i = 0; i < 6; i++) {
      str += chars[Math.floor(Math.random() * 16)];
    }

    setColor(str);
  };

  const isDark = color.includes("0") || color.includes("#0");

  return (
    <div className={styles.wrapper} style={{ backgroundColor: color }}>
      <div className={styles.card}>
        <div className={styles.buttonGroup}>
          <button onClick={hexHandler}>HEX</button>
          <button onClick={rgbHandler}>RGB</button>
          <button onClick={randomHandler}>RANDOM</button>
        </div>

        <div
          className={styles.info}
          style={{ color: isDark ? "white" : "black" }}
        >
          <h2>{mode} COLOR</h2>
          <h1>{color}</h1>
        </div>
      </div>
    </div>
  );
};

export default RandomColor;