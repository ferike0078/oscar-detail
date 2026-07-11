import Header from "./components/Header"
import Hero from "./components/Hero"
import FeatureStrip from "./components/FeatureStrip"
import About from "./components/About"
import Services from "./components/Services"
import Pricing from "./components/Pricing"
import Gallery from "./components/Gallery"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="bg-ink-950">
      <Header />
      <main>
        <Hero />
        <FeatureStrip />
        <About />
        <Services />
        <Pricing />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
