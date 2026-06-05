import React, { useState } from "react";
import styles from "./Tab_bar.module.css";

const Tab_disp = ({ tabs = [], onClick }) => {
  const [currentTabIndex, setCurrentTabIndex] = useState(0);

  function handleClick(index) {
    setCurrentTabIndex(index);

    if (onClick) {
      onClick(index);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.tab_header}>
        {tabs.map((tab, index) => (
          <p
            key={index}
            onClick={() => handleClick(index)}
            className={
              currentTabIndex === index
                ? styles.active
                : styles.tab_items
            }
          >
            {tab.label}
          </p>
        ))}
      </div>

      <div className={styles.content}>
        {tabs.length > 0 && tabs[currentTabIndex]?.content}
      </div>
    </div>
  );
};

export default Tab_disp;