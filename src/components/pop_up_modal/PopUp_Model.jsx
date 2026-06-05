import React, { useState } from "react";
import PopUp_Model_test from "./popup_Model_test";
import styles from "./PopUp_Model.module.css";

const PopUp_Model = () => {
  const [showPopUp, setShowPopUp] = useState(false);

  const onClose = () => {
    setShowPopUp(false);
  };

  return (
    <div className={styles.wrapper}>
      <button
        onClick={() => setShowPopUp(true)}
        className={styles.openBtn}
      >
        Open Popup
      </button>

      {showPopUp && (
        <PopUp_Model_test
          onClose={onClose}
          header={<h2>Popup Header</h2>}
          body={<p>This is props body content</p>}
          footer={<button onClick={onClose}>Close</button>}
        />
      )}
    </div>
  );
};

export default PopUp_Model;