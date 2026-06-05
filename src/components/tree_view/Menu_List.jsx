import React from 'react'
import Menu_Iems from './Menu_Iems'
import styles from './RecursiveMenu.module.css'


const Menu_List = ({list=[]}) => {
  return (
    <ul style={{marginLeft:"20px"}}  className={styles.item_contaienr}>
        {
            list &&list.length 
            ? list.map((listitems ,index) => {
                return <Menu_Iems key={index} items={listitems}/>
            })
            :null
        }
    </ul>
  )
}

export default Menu_List