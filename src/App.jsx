import { useState } from 'react'
import Navigation from './components/layout/Navigation.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import About from './components/sections/About.jsx'
import Founder from './components/sections/Founder.jsx'
import GirlPower from './components/sections/GirlPower.jsx'
import Programs from './components/sections/Programs.jsx'
import Outreach from './components/sections/Outreach.jsx'
import Impact from './components/sections/Impact.jsx'
import Gallery from './components/sections/Gallery.jsx'
import Events from './components/sections/Events.jsx'
import Join from './components/sections/Join.jsx'

export default function App() {
  const [prefill, setPrefill] = useState(null)

  const handleRegister = (event) => {
    setPrefill({
      intent: 'Take a training',
      message: `I would like to register for ${event.title} on ${event.day} ${event.month} in ${event.place}.`,
      at: Date.now(),
    })
  }

  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Founder />
        <GirlPower />
        <Programs />
        <Outreach />
        <Impact />
        <Gallery />
        <Events onRegister={handleRegister} />
        <Join prefill={prefill} />
      </main>
      <Footer />
    </>
  )
}
