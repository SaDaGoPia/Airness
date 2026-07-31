import './PopularNow.css'
import { useState, useEffect, useRef } from 'react'

// The API ignores an explicit per_page value and always returns its
// default page size, so the result is trimmed to size client-side below.
const KICKSDB_URL = 'https://api.kicks.dev/v3/stockx/products?query=Air+Jordan'
const apiKey = import.meta.env.VITE_KICKSDB_API_KEY

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function animateScrollTo(el, targetLeft, duration = 450) {
  const startLeft = el.scrollLeft
  const distance = targetLeft - startLeft
  const startTime = performance.now()

  // scroll-snap-type fights a manually-driven scrollLeft animation (the
  // browser snaps intermediate positions back), so it's suspended for the
  // duration of the animation and restored once we land on the target.
  el.classList.add('no-snap')

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1)
    el.scrollLeft = startLeft + distance * easeInOutCubic(progress)
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      el.classList.remove('no-snap')
    }
  }

  requestAnimationFrame(step)
}

function PopularNow() {
  const [sneakers, setSneakers] = useState([])
  const [status, setStatus] = useState(apiKey ? 'loading' : 'error') // 'loading' | 'ready' | 'error'
  const scrollContainerRef = useRef(null)
  const dragRef = useRef({ dragging: false, moved: false, startX: 0, startScrollLeft: 0 })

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
        setSneakers(
          (data.data || [])
            .slice(0, 12)
            .map((p) => ({
              id: p.id,
              name: p.title,
              category: p.category || p.brand,
              price: p.avg_price ?? p.min_price ?? null,
              image: p.image,
              link: p.link,
            }))
        )
        setStatus('ready')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error fetching sneakers from KicksDB:', err)
          setStatus('error')
        }
      })

    return () => controller.abort()
  }, [])

  const scroll = (direction) => {
    const el = scrollContainerRef.current
    if (!el) return
    const card = el.querySelector('.sneaker-card')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 16
    const step = (card ? card.offsetWidth : el.clientWidth * 0.8) + gap
    const target = el.scrollLeft + (direction === 'left' ? -step : step)
    animateScrollTo(el, target)
  }

  const onPointerDown = (e) => {
    const el = scrollContainerRef.current
    if (!el) return
    dragRef.current = { dragging: true, moved: false, startX: e.clientX, startScrollLeft: el.scrollLeft }
    el.classList.add('dragging', 'no-snap')
    el.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e) => {
    const el = scrollContainerRef.current
    const drag = dragRef.current
    if (!drag.dragging || !el) return
    const delta = e.clientX - drag.startX
    if (Math.abs(delta) > 5) drag.moved = true
    el.scrollLeft = drag.startScrollLeft - delta
  }

  // Dragging the strip fires a click on release; suppress navigation for
  // that gesture so it only opens a card on an actual (non-drag) click.
  const onCardClick = (e) => {
    if (dragRef.current.moved) e.preventDefault()
  }

  const endDrag = (e) => {
    const el = scrollContainerRef.current
    dragRef.current.dragging = false
    if (el) {
      el.classList.remove('dragging', 'no-snap')
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <section className="popular-now">
      <div className="popular-now-header">
        <h2>Popular Right Now</h2>
        <div className="popular-now-controls">
          <button className="scroll-btn prev" onClick={() => scroll('left')} aria-label="Scroll left">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button className="scroll-btn next" onClick={() => scroll('right')} aria-label="Scroll right">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {status === 'loading' && <div className="popular-now-status">Loading sneakers...</div>}
      {status === 'error' && (
        <div className="popular-now-status">
          Could not load live sneaker data. Set VITE_KICKSDB_API_KEY in .env.
        </div>
      )}

      {status === 'ready' && (
        <div
          className="popular-now-container"
          ref={scrollContainerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {sneakers.map((sneaker) => (
            <a
              href={sneaker.link}
              target="_blank"
              rel="noreferrer"
              className="sneaker-card"
              key={sneaker.id}
              onClick={onCardClick}
            >
              <div className="sneaker-image">
                <img src={sneaker.image} alt={sneaker.name} />
              </div>
              <div className="sneaker-info">
                <h3>{sneaker.name}</h3>
                <p className="sneaker-category">{sneaker.category}</p>
                <p className="sneaker-price">
                  {sneaker.price != null ? `$${Math.round(sneaker.price)}` : 'Price unavailable'}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}

export default PopularNow
