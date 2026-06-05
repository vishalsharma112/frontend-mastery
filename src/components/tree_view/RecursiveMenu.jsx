import React from 'react'
import styles from './RecursiveMenu.module.css'
import {menuItems} from './sideMenu'
import Menu_List from './Menu_List'
const RecursiveMenu = () => {
    return (
    <div className={styles.wrapper}>
        <Menu_List list={menuItems}/>
    </div>
  )
}

export default RecursiveMenu
