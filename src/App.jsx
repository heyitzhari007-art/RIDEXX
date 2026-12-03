import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import About from './components/About.jsx'
import Contact from './components/Contenct.jsx'
import Feature from './components/Feature.jsx'
import Hero from './components/Hero.jsx'

function App() {
  useEffect(() => {
    window.history.replaceState(
      window.history.state,
      '',
      `${window.location.pathname}${window.location.search}`
    )
    window.scrollTo(0, 0)
  }, [])
  useEffect(() => {
    AOS.init({
      duration: 800,
    })
  }, [])

  return (
    <main>
      <Hero />
      <About />
      <Feature />
      <Contact />
    </main>
  )
}

export default App
