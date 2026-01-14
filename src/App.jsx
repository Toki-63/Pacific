import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import OurServices from './Components/OurServices'
import Platform from './Components/Platform'
import YourBenefits from './Components/YourBenefits'
import OurTips from './Components/OurTips'
import Testimonial from './Components/Testimonial'
import Ready from './Components/Ready'
import Footer from './Components/footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Banner/>
      <OurServices/>
      <Platform/>
      <YourBenefits/>
      <OurTips/>
      <Testimonial/>
      <Ready/>
      <Footer/>
    </>
  )
}

export default App
