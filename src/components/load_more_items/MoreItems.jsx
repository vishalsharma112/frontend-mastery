import React, { useEffect, useRef, useState } from "react";
import styles from "./MoreItems.module.css";

const MoreItems = ({ limit = 10 }) => {
  const [isDisabled, setIsDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const skip = useRef(0);

  const fetchData = async () => {
    try {
      setLoading(true);

      const url = `https://dummyjson.com/products?limit=${limit}&skip=${skip.current}&select=title,price,thumbnail,brand`;

      const response = await fetch(url);
      const result = await response.json();

      setData((prev) => [...prev, ...result.products]);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const loadHandler = () => {
    skip.current += limit;

    if (skip.current + limit >= 100) {
      setIsDisabled(true);
    }

    fetchData();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {data.map((product) => (
          <div key={product.id} className={styles.item}>
            <img
              src={product.thumbnail}
              alt={product.title}
              className={styles.item_image}
            />

            <h2 className={styles.item_brand}>
              {product.brand}
            </h2>

            <h3 className={styles.item_title}>
              {product.title}
            </h3>

            <h5 className={styles.item_price}>
              ${product.price}
            </h5>
          </div>
        ))}
      </div>

      {loading && (
        <div className={styles.spinner}></div>
      )}

      <button
        className={styles.loadbtn}
        onClick={loadHandler}
        disabled={loading || isDisabled}
      >
        {loading ? "Loading..." : "Load More Items"}
      </button>

      {isDisabled && (
        <h4 className={styles.limit_msg}>
          You Have Reached 100 Products
        </h4>
      )}
    </div>
  );
};

export default MoreItems;

