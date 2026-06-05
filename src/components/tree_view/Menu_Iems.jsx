import React, { useState } from "react";
import Menu_List from "./Menu_List";
import styles from './RecursiveMenu.module.css'


const Menu_Iems = ({ items = [] }) => {

const [dispalayCurrentChildren,setDisplayCurrentChildren] = useState({});

const clickHandler=(currentlabel)=>{//home 
    setDisplayCurrentChildren({
        ...dispalayCurrentChildren ,//{...{}, } !displayCurrentChildren["home"]
        [currentlabel] : !dispalayCurrentChildren[currentlabel]
    })
    // console.log(dispalayCurrentChildren)

}

  return (
    <li className={styles.listitems}>
        <div>
            {items.label}
             <span onClick={()=> clickHandler(items.label)}> 
                {items?.children?.length >0  ?
                (
                    <span className={styles.itembtn}>
                        {dispalayCurrentChildren[items.label] ?"-":"+" }
                    </span>
                )
                :null}
                </span>   
        </div>
            {
                items?.children?.length > 0 &&dispalayCurrentChildren[items.label]
                ? <Menu_List list={items.children} /> 
                : null
            }    
    </li>
  );
};

export default Menu_Iems;
