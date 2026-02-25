import './TopBar.css'
import { useState, useEffect } from 'react'
import nikeLogo from '../../assets/img/Logo_NIKE.svg'

function TopBar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`top-bar ${isScrolled ? 'top-bar-hidden' : ''}`}>
      <div className="top-bar-left">
        <a href="https://www.nike.com/" className="top-bar-logo">
          <img src={nikeLogo} alt="Nike" />
        </a>
      </div>
      <div className="top-bar-right">
        <a href="https://www.nike.com/us/es/jordan" className="top-bar-link">About Jordan Brand</a>
        <span className="top-bar-separator">|</span>
        <a href="#" className="top-bar-link">Help</a>
        <span className="top-bar-separator">|</span>
        <a href="#" className="top-bar-link">Credits</a>
      </div>
    </div>
  )
}

export default TopBar
