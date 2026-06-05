import React, { useEffect, useState } from "react";
import styles from "./ImageSlider.module.css";
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
const ImageSlider = ({ count = 10 }) => {
  const [image, setImage] = useState([]);
  const [laoding, setLoading] = useState(false);
  const [cuurnetSlide, setCurrentSlide] = useState(0);

  const fetchData = async () => {
    setLoading(true);
    let url = `https://picsum.photos/v2/list?page=3&limit=${count}`;
    await fetch(url)
      .then((res) => res.json())
      .then((d) => {
        setImage(d);
        return d;
      })
      .catch((error) => console.error(error));
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className={styles.wrapper}>
      {
       laoding ? (<h2>Loading...</h2>) 
       : (  <div className={`${styles.container} ${styles.active}`}>
            <FaChevronCircleLeft 
            onClick={ cuurnetSlide === 0?()=>setCurrentSlide(image.length-1): ()=>setCurrentSlide(cuurnetSlide-1) }
            className={`${styles.arrow} ${styles.arrow_left}`} />
                {image && image.length
                ? image.map((user, index) => {
                    return (
                    <img
                        key={user.id}
                        src={user.download_url}
                        alt={user.download_url}
                        className={cuurnetSlide ===index ?`${styles.current_image}` : `${styles.current_image} ${styles.hide_current_image }`}
                    />
                    );
                 })
                 : null
                }
          <FaChevronCircleRight  className={`${styles.arrow} ${styles.arrow_right}`}  
              onClick={ cuurnetSlide === image.length-1 ? ()=>setCurrentSlide(0): ()=>setCurrentSlide(cuurnetSlide+1) }

          />

          <span className={`${styles.circleIndicator} `}>
            {
                image && image.length
                ? image.map((_, index) => {
                     return <button
                        key={index}
                        className={
                            cuurnetSlide === index
                            ? ` ${styles.current_indicator}`
                            : ` ${styles.current_indicator}  ${styles.inactive_indicator}`
                    }
                    onClick={()=> setCurrentSlide(index)}
                    > </button>;
                })
                :null}
          </span>
        </div>
      )}
    </div>
  );
};

export default ImageSlider;
