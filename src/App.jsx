import React from 'react'
import Accordian from './components/accordian/Accordian'
import RandomColor from './components/randomcolor/RandomColor'
import Star from './components/star-rating/Star'
import './App.css'
import ImageSlider from './components/image-slider/ImageSlider'
import Slider from './components/slider_image/Slider'
import MoreItems from './components/load_more_items/MoreItems'
import RecursiveMenu from './components/tree_view/RecursiveMenu'
import QrCode from './components/qrCode/QrCode'
import LightDarkTheme from './components/themeChange/LightDarkTheme'
import Scroll_Indiactor from './components/scroll-indiactor/Scroll_Indiactor'
import Tab_bar from './components/custom_tabs/Tab_bar'
import PopUp_Model from './components/pop_up_modal/PopUp_Model'
import Github from './components/git_hub_profile_finder/Github'
import SearchBar from './components/searchauto_completewith_api/SearchBar'
const App = () => {
  return (
    <>
      <div className='App'>
        <LightDarkTheme />
        <Slider />
        <Star noOfStars={10} />
        <ImageSlider />
        <Accordian />
        <RandomColor />
        <Scroll_Indiactor />
        <Tab_bar />
        <PopUp_Model />
        <Github />
        <RecursiveMenu />
        <QrCode />
        <SearchBar />
        <MoreItems />
      </div>
    </>
  )
}

export default App