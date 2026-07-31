import './NewArrivals.css'
import { useState, useEffect } from 'react'

// The API ignores an explicit per_page value and always returns its
// default page size, so the result is trimmed to size client-side below.
const KICKSDB_URL = 'https://api.kicks.dev/v3/stockx/products?query=Air+Jordan'
const apiKey = import.meta.env.VITE_KICKSDB_API_KEY

function NewArrivals() {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState(apiKey ? 'loading' : 'error') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    if (!apiKey) return

    const controller = new AbortController()

    fetch(KICKSDB_URL, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`KicksDB request failed (${res.status})`)
        return res.json()
      })
      .then((data) => {
        const mapped = (data.data || [])
          .map((p) => ({
            id: p.id,
            name: p.title,
            category: p.category || p.brand,
            price: p.avg_price ?? p.min_price ?? null,
            image: p.image,
            link: p.link,
            createdAt: p.created_at,
          }))
          // sort newest-first; created_at is the one date field confirmed
          // reliable across the API's docs and live responses
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 6)

        setItems(mapped)
        setStatus('ready')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error fetching new arrivals from KicksDB:', err)
          setStatus('error')
        }
      })

    return () => controller.abort()
  }, [])

  const [hero, ...rail] = items

  return (
    <section className="new-arrivals">
      <div className="new-arrivals-header">
        <h2>New Arrivals</h2>
      </div>

      {status === 'loading' && <div className="new-arrivals-status">Loading new arrivals...</div>}
      {status === 'error' && (
        <div className="new-arrivals-status">
          Could not load live sneaker data. Set VITE_KICKSDB_API_KEY in .env.
        </div>
      )}

      {status === 'ready' && hero && (
        <div className="new-arrivals-spotlight">
          <div className="spotlight-hero">
            <span className="spotlight-badge">New Release</span>
            <div className="spotlight-hero-image">
              <img src={hero.image} alt={hero.name} />
            </div>
            <div className="spotlight-hero-info">
              <h3>{hero.name}</h3>
              <p className="spotlight-category">{hero.category}</p>
              <p className="spotlight-price">
                {hero.price != null ? `$${Math.round(hero.price)}` : 'Price unavailable'}
              </p>
              {hero.link && (
                <a href={hero.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                  View on StockX
                </a>
              )}
            </div>
          </div>

          <div className="spotlight-rail">
            {rail.map((item) => (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="spotlight-rail-item"
                key={item.id}
              >
                <div className="spotlight-rail-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="spotlight-rail-info">
                  <h4>{item.name}</h4>
                  <p className="spotlight-category">{item.category}</p>
                  <p className="spotlight-price">
                    {item.price != null ? `$${Math.round(item.price)}` : 'Price unavailable'}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default NewArrivals
