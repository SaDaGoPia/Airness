import './JordanHero.css'
import { useState, useEffect } from 'react'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

function JordanHero() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 200
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [scrolled])

  return (
    <header className={`jordan-hero ${scrolled ? 'scrolled' : ''}`}>
      <div className="jordan-logo-container">
        <div className="hover hover-1"></div>
        <div className="hover hover-2"></div>
        <div className="hover hover-3"></div>
        <div className="hover hover-4"></div>
        <div className="hover hover-5"></div>
        <div className="hover hover-6"></div>
        <div className="hover hover-7"></div>
        <div className="hover hover-8"></div>
        <div className="hover hover-9"></div>
        <div className="jordan-logo">
          <img src={jordanLogo} alt="Jordan" />
        </div>
      </div>

      <nav className="jordan-nav">
        <a href="#" className="jordan-nav-link">New Arrivals</a>
        <a href="#" className="jordan-nav-link">Jordan Sport</a>
        <a href="#" className="jordan-nav-link">Purpose & Community</a>
        <div className="jordan-nav-logo">
          <img src={jordanLogo} alt="Jordan" />
        </div>
        <a href="#" className="jordan-nav-link">Shoes</a>
        <a href="#" className="jordan-nav-link">Clothing</a>
        <a href="#" className="jordan-nav-link">Accessories</a>
      </nav>
    </header>
  )
}

export default JordanHero
