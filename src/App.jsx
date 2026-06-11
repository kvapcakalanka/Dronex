import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import WhyDronexAI from './components/WhyDronexAI/WhyDronexAI'
import PoweringFuture from './components/PoweringFuture/PoweringFuture'
import PoweringPossibilities from './components/PoweringPossibilities/PoweringPossibilities'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <main className="bg-dark text-white font-sans">
      <Navbar />
      <Hero />
      <Features />
      <WhyDronexAI />
      <PoweringFuture />
      <PoweringPossibilities />
      <Footer />
    </main>
  )
}

export default App