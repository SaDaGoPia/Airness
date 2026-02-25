import './App.css'
import TopBar from './components/TopBar'
import PromoBanner from './components/PromoBanner'
import JordanHero from './components/JordanHero'
import FeaturedPromo from './components/FeaturedPromo'
import Gallery from './pages/Gallery'
import DualPromo from './components/DualPromo'
import PopularNow from './components/PopularNow'

import { useEffect, useState } from 'react'

function App() {
  const [route, setRoute] = useState(() => (window.location.hash === '#gallery' ? 'gallery' : 'home'))

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash === '#gallery' ? 'gallery' : 'home')
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (to) => {
    window.location.hash = to === 'gallery' ? '#gallery' : ''
    setRoute(to)
  }

  return (
    <div className="app">
      <TopBar />
      <JordanHero />
      {route === 'home' && (
        <>
          <FeaturedPromo onNavigate={navigate} />
          <DualPromo />
          <PopularNow />
        </>
      )}
      {route === 'gallery' && <Gallery onBack={() => navigate('home')} />}
    </div>
  )
}

export default App
