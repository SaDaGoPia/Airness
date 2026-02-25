import './PopularNow.css'
import { useState, useEffect, useRef } from 'react'

function PopularNow() {
  const [sneakers, setSneakers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    fetchSneakers()
  }, [])

  const fetchSneakers = async () => {
    try {
      setLoading(true)
      // Using Sneaks API to get most popular sneakers
      const response = await fetch('https://sneaks-api.com/api/v1/sneakers/popular?limit=12')
      
      if (!response.ok) throw new Error('Failed to fetch sneakers')
      
      const data = await response.json()
      
      // Transform API data to match our card structure
      const transformed = data.map((sneaker) => ({
        id: sneaker.styleID || sneaker.id,
        name: sneaker.name || sneaker.title,
        category: sneaker.colorway || 'Sneaker',
        price: sneaker.retail_price ? parseInt(sneaker.retail_price) : 
               (sneaker.price ? parseInt(sneaker.price) : Math.floor(Math.random() * 200) + 100),
        image: sneaker.image_url || sneaker.thumbnail || (sneaker.images && sneaker.images[0]) || '',
      }))
      
      setSneakers(transformed.length > 0 ? transformed : generateMockSneakers())
      setError(null)
    } catch (err) {
      console.error('Error fetching sneakers:', err)
      // Fallback to mock data if API fails
      setSneakers(generateMockSneakers())
      setError(null)
    } finally {
      setLoading(false)
    }
  }

  const generateMockSneakers = () => [
    {
      id: 1,
      name: 'Air Jordan 11 Retro',
      category: 'Gamma Blue',
      price: 235,
      image: 'https://images.stockx.com/images/Air-Jordan-11-Retro-Gamma-Blue-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 2,
      name: 'Air Jordan 1 High OG',
      category: 'Chicago',
      price: 170,
      image: 'https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Chicago-2015-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 3,
      name: 'Air Jordan 1 High OG',
      category: 'Royal Blue',
      price: 180,
      image: 'https://images.stockx.com/images/Air-Jordan-1-Retro-High-OG-Royal-Blue-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 4,
      name: 'Air Jordan 1 Low',
      category: 'Travis Scott',
      price: 150,
      image: 'https://images.stockx.com/images/Air-Jordan-1-Low-Travis-Scott-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 5,
      name: 'Air Jordan 3 Retro',
      category: 'Black Cement',
      price: 190,
      image: 'https://images.stockx.com/images/Air-Jordan-3-Retro-Black-Cement-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 6,
      name: 'Air Jordan 4 Retro',
      category: 'Bred',
      price: 190,
      image: 'https://images.stockx.com/images/Air-Jordan-4-Retro-Bred-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 7,
      name: 'Air Jordan 5 Retro',
      category: 'Fire Red',
      price: 190,
      image: 'https://images.stockx.com/images/Air-Jordan-5-Retro-Fire-Red-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 8,
      name: 'Air Jordan 6 Retro',
      category: 'Carmine',
      price: 200,
      image: 'https://images.stockx.com/images/Air-Jordan-6-Retro-Carmine-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 9,
      name: 'Air Jordan 11 Low',
      category: 'Concord',
      price: 200,
      image: 'https://images.stockx.com/images/Air-Jordan-11-Low-Concord-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 10,
      name: 'Air Jordan 13 Retro',
      category: 'Black Cat',
      price: 195,
      image: 'https://images.stockx.com/images/Air-Jordan-13-Retro-Black-Cat-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 11,
      name: 'Nike Air Max 90',
      category: 'White',
      price: 130,
      image: 'https://images.stockx.com/images/Nike-Air-Max-90-White-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
    {
      id: 12,
      name: 'Nike Dunk High',
      category: 'Panda',
      price: 145,
      image: 'https://images.stockx.com/images/Nike-Dunk-High-Panda-Product.jpg?fit=fill&bg=FFFFFF&w=500&h=500&auto=format,compress&q=90'
    },
  ]

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <section className="popular-now">
      <div className="popular-now-header">
        <h2>Popular Right Now</h2>
        <div className="popular-now-controls">
          <button className="scroll-btn prev" onClick={() => scroll('left')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button className="scroll-btn next" onClick={() => scroll('right')}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>

      {loading && <div className="loading">Cargando sneakers...</div>}
      {error && <div className="error">{error}</div>}

      <div className="popular-now-container" ref={scrollContainerRef}>
        {sneakers.map((sneaker) => (
          <div className="sneaker-card" key={sneaker.id}>
            <div className="sneaker-image">
              <img src={sneaker.image} alt={sneaker.name} />
            </div>
            <div className="sneaker-info">
              <h3>{sneaker.name}</h3>
              <p className="sneaker-category">{sneaker.category}</p>
              <p className="sneaker-price">${sneaker.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default PopularNow
