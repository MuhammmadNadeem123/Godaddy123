import React, { useEffect, useState } from 'react';
import './App.css'
import Navbar from './component/layout/Navbar'
import Hero from './pages/Hero'
import Trustpilot from './pages/Trustpilot'
import SearchBar from './pages/SearchBar'
import TabsContainer from './pages/TabsContainer'
import WebsitesMarketingSlider from './pages/WebsitesMarketingSlider'
import Templates from './pages/Templates'
import BackgroundSection from './pages/BackgroundSection'
import FaqSection from './pages/FaqSection';
import TextSlider from './pages/TextSlider';
import Footer from './pages/Footer';
import Airo from './pages/Airo';
// import VedioSlider from './pages/VedioSlider';
function App() {
   

  return (
  <>
  <Navbar/>
  <SearchBar/>
  <Hero/>
  <Trustpilot/>
  <TabsContainer/>
  <WebsitesMarketingSlider/>
  <Templates/>
  <Airo/>
  {/* <VedioSlider/> */}
  <BackgroundSection/>
  <FaqSection/>
  <TextSlider/>
  <Footer/>
  </>
  )
}

export default App
