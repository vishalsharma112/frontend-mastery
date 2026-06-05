import React, { useState } from "react";
import styles from "./QrCode.module.css";
import QRCode from "react-qr-code";

const QrCode = () => {
  const [input, setInput] = useState("");
  const [qrValue, setQrValue] = useState("");

  const qrHandler = () => {
    setQrValue(input);
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>QR Code Generator</h2>

      <p className={styles.subtitle}>
        Create QR code of your name or anything you type
      </p>

      <div className={styles.inputBox}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter your name..."
          className={styles.input}
        />

        <button
          className={styles.button}
          disabled={!input.trim()}
          onClick={qrHandler}
        >
          Generate QR
        </button>
      </div>

      {qrValue && (
        <div className={styles.qrBox}>
          <QRCode
            size={220}
            value={qrValue}
            bgColor="#ffffff"
          />
          <p className={styles.qrText}>
            Searching for: <b>{qrValue}</b>
          </p>
        </div>
      )}
    </div>
  );
};

export default QrCode;
