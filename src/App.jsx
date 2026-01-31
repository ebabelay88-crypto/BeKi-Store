import React from 'react'
import TopBar from './components/TopBar/TopBar'
import Header from './components/Header/Header'
import HeroSlider from './components/Hero/HeroSlider'
import ServiceHighlights from './components/Services/ServiceHighlights'
import PromoGrid from './components/Promotions/PromoGrid'
import ProductsSection from './components/Products/ProductsSection'
import ProductGrid from './components/Products/ProductGrid'
import Footer from './components/Footer/Footer'



const App = () => {
  return (
    <div>
      <TopBar/>
      <Header/>
      <HeroSlider />
      <ServiceHighlights />
      <PromoGrid />
      
      <ProductGrid />
      <Footer />
    </div>
  )
}

export default App
