import React from "react";
import styles from "./PopUp_Model.module.css";

const PopUp_Model_test = ({ header, body, footer, onClose }) => {
  return (
    <div className={styles.modal_overlay} onClick={onClose}>
      <div
        className={styles.modal_content}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={styles.close_icon} onClick={onClose}>
          &times;
        </span>

        <div className={styles.header}>
          {header || <div>Default Header</div>}
        </div>

        <div className={styles.body}>
          {body || <div>Default Body</div>}
        </div>

        <div className={styles.footer}>
          {footer || <div>Default Footer</div>}
        </div>
      </div>
    </div>
  );
};

export default PopUp_Model_test;