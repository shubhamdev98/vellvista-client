import Navbar from './components/Navbar/Navbar'
import HeroSection from './components/Hero/HeroSection'
import ProductSection from './components/Hero/ProductSection'
import FounderProfile from './components/Hero/FounderProfile'
import Footer from './components/Hero/Footer'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ProductSection />
      <FounderProfile />
      <Footer />
      {/* <Login/>
      <Signup/> */}
    </div>
  )
}

export default App
