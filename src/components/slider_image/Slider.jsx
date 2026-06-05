import React, { useEffect, useState } from 'react'
import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";
import styles from './Slider.module.css'

const Slider = ({limit = 10}) => {
    const [images,setImages] = useState([]);
    const [laoding,setLoading] = useState(false);
    const [cuurentSlide,setCurrentSlide] = useState(0);
    
    const fetchData  =async()=>{
        setLoading(true)
        const url =`https://picsum.photos/v2/list?page=7&limit=${limit}`;
        
        let res =await fetch(url)
        .then(res => res.json())
        .then(data => {   setImages(data); return data})
        .catch(err=> { console.error(err); return "error occur"+err })
        
        if(res){
            setLoading(false);
        }else{
            alert("error occured ");
            setImages(false);
        }
    }

    useEffect(()=>{
        fetchData();
    },[])

    return (
    <div className={styles.wrapper}>
            {
                laoding 
                ? <h2>Loading.....</h2>
                :<div className={styles.container}>
                    <FaChevronCircleLeft  className={`${styles.arrow} ${styles.arrow_left} `}
                        onClick={()=>setCurrentSlide(cuurentSlide===0?images.length-1 : cuurentSlide-1 )}
                    />
                        { 
                            images&& images.length
                            ?  images.map((user,index)=>{
                                return <img key={user.id} src={user.download_url} alt={user.download_url} 
                                className={ cuurentSlide=== index ?`${styles.images} ${styles.in_active_images}`:`${styles.images} ${styles.inactive_images}`}
                                />
                            })
                            :<div>ram</div>

                        }
                    <FaChevronCircleRight className={`${styles.arrow} ${styles.arrow_right} `}
                     onClick={()=>setCurrentSlide(cuurentSlide===images.length-1 ? 0 : cuurentSlide+1 )}
                    />
                   
                    <span className={`${styles.circle} `}>
                        {images.map((_,index)=>{
                            return <button key={index} 
                             onClick={()=> setCurrentSlide(index)}
                            className={cuurentSlide===index?`${styles.circleBtn} ${styles.circleBtn_active} `:`${styles.circleBtn} ${styles.circleBtn_inactive} `}></button>
                        })}
                    </span >
                    
                 </div>
            }
    </div>
  )
}

export default Slider
