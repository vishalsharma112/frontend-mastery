import styles from './Star.module.css'
import React, { useState } from 'react'
import { FaStar } from "react-icons/fa";
const Star = ({noOfStars}) => {
    const [rating ,setRating] = useState(0);
    const [hower,setHower] = useState(0);


    return (
    <div className={styles.wrapper}> 
        <div >
            {
                [...Array(noOfStars)].map((_,index)=>{
                    index+=1;
                    return <FaStar className={index<= (hower||rating) ?styles.active :styles.inactive } key={index}
                        onClick={()=>setRating(index)}
                        onMouseEnter={()=>setHower(index)}
                        onMouseLeave={()=>setHower(rating)}
                    />  
                })
            }
        </div>

    </div>
  )
}

export default Star