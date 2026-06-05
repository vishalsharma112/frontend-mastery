import React from 'react'
import UseLocalStorageCustomHook from './UseLocalStorageCustomHook'
import styles from './LightDarkTheme.module.css'

const LightDarkTheme = () => {

  const[theme ,setTheme] = UseLocalStorageCustomHook('theme',"dark");
    const themHandler=()=>{
        setTheme(theme==="dark"?'light' :"dark");
        // alert(theme)
    }
    return (
    <div className={styles.wrapper} data-theme={theme}>
       <div className={styles.container}>
         <p className={styles.pera}>Hello world !</p>
        <button onClick={themHandler} className={styles.btn}>change Theme</button>
       </div>

    </div>
  )
}

export default LightDarkTheme