import React, { useEffect, useState } from "react";
import styles from "./Scroll_Indiactor.module.css";

const Scroll_Indiactor = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  const handleScrollPercentage = () => {
    const scrollTop =
      document.documentElement.scrollTop || document.body.scrollTop;

    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (scrollHeight <= 0) return;

    const percent = (scrollTop / scrollHeight) * 100;
    setScrollPercentage(percent);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScrollPercentage);

    // run once initially in case page is already scrolled
    handleScrollPercentage();

    return () => {
      window.removeEventListener("scroll", handleScrollPercentage);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.progress_bar}>
        <h1 className={styles.progress_bar_header}>
          Custom Scroll Indicator
        </h1>

        <div className={styles.progress_tracker}>
          <div
            className={styles.current_progress}
            style={{ width: `${scrollPercentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default Scroll_Indiactor;
