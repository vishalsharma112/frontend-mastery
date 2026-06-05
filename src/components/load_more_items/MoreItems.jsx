import React, { useEffect, useState } from "react";
import styles from "./MoreItems.module.css";

const LIMIT = 8;
const MAX_PRODUCTS = 100;

const MoreItems = () => {
  const [data, setData] = useState([]);
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);

  const fetchData = async (currentSkip) => {
    try {
      setLoading(true);

      const url = `https://dummyjson.com/products?limit=${LIMIT}&skip=${currentSkip}&select=title,price,thumbnail,brand`;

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
    fetchData(0);
  }, []);

  const loadHandler = () => {
    const nextSkip = skip + LIMIT;

    setSkip(nextSkip);
    fetchData(nextSkip);

    if (nextSkip >= MAX_PRODUCTS - LIMIT) {
      setIsDisabled(true);
    }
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

            <h2 className={styles.item_brand}>{product.brand}</h2>

            <h3 className={styles.item_title}>{product.title}</h3>

            <h5 className={styles.item_price}>${product.price}</h5>
          </div>
        ))}
      </div>

      {loading && (
        <div className={styles.loaderWrapper}>
          <div className={styles.spinner}></div>
          <p className={styles.loadingText}>Loading products...</p>
        </div>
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
          You Have Reached the 100 Products Limit
        </h4>
      )}
    </div>
  );
};

export default MoreItems;