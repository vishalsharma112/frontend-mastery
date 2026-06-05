import React from "react";
import styles from "./SearchItems.module.css";

const Search_Items = ({ filterdata, userSelect }) => {
  console.log(userSelect)
  console.log(filterdata);
  
  return (
    <ul className={styles.suggestions}>
      {filterdata.map((item, index) => (
        <li
          key={index}
          className={styles.item}
          onClick={() =>userSelect(item)}
        >
          {item}
        </li>
      ))}
    </ul>
  );
};

export default Search_Items;