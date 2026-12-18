


import { useState } from 'react'


import BashJourney from './components/BashJourney.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import EventDiscovery from './components/EventDiscovery.jsx'
import AboutUs from './components/AboutUs.jsx'
import GetInTouch from './components/GetInTouch.jsx'
import Footer from './components/Footer.jsx'



function App() 
{
  const [showJourney, setShowJourney] = useState(false)

  return (
    <>
      <Navbar />

      {showJourney ? (
        <BashJourney />
      ) : (
        <>
          <Hero onStartBash={() => setShowJourney(true)} />
          <Features />
          <EventDiscovery />
          <AboutUs />
          <GetInTouch />
          <Footer />
        </>
      )}
    </>
  )
}

export default App


