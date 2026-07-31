import './JordanHero.css'
import { useState, useEffect, useRef } from 'react'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

const apiKey = import.meta.env.VITE_KICKSDB_API_KEY

function JordanHero() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searchStatus, setSearchStatus] = useState('idle') // idle | loading | ready | error
  const searchRef = useRef(null)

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

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const runSearch = async (e) => {
    e.preventDefault()
    if (!query.trim() || !apiKey) {
      setSearchStatus('error')
      return
    }

    setSearchStatus('loading')
    try {
      const res = await fetch(
        `https://api.kicks.dev/v3/stockx/products?query=${encodeURIComponent(query)}`,
        { headers: { Authorization: `Bearer ${apiKey}` } }
      )
      if (!res.ok) throw new Error(`Search failed (${res.status})`)
      const data = await res.json()
      setResults(
        (data.data || []).slice(0, 5).map((p) => ({
          id: p.id,
          name: p.title,
          price: p.avg_price ?? p.min_price ?? null,
          image: p.image,
          link: p.link,
        }))
      )
      setSearchStatus('ready')
    } catch (err) {
      console.error('Error searching KicksDB:', err)
      setSearchStatus('error')
    }
  }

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
        <div className="jordan-nav-search" ref={searchRef}>
          <button
            type="button"
            className="search-toggle"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {searchOpen && (
            <form className="search-panel" onSubmit={runSearch}>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sneakers..."
                aria-label="Search sneakers"
                autoFocus
              />

              {searchStatus === 'loading' && <p className="search-status">Searching...</p>}
              {searchStatus === 'error' && (
                <p className="search-status">
                  {apiKey ? 'Search failed. Try again.' : 'Set VITE_KICKSDB_API_KEY in .env to enable search.'}
                </p>
              )}
              {searchStatus === 'ready' && (
                <ul className="search-results">
                  {results.length === 0 && <li className="search-status">No matches found.</li>}
                  {results.map((r) => (
                    <li key={r.id}>
                      <a href={r.link} target="_blank" rel="noreferrer">
                        <img src={r.image} alt={r.name} />
                        <span>
                          {r.name}
                          <strong>{r.price != null ? `$${Math.round(r.price)}` : 'Price unavailable'}</strong>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </form>
          )}
        </div>
      </nav>
    </header>
  )
}

export default JordanHero
