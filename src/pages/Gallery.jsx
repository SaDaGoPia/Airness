import './Gallery.css'
import { useState, useEffect } from 'react'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

const PEXELS_URL = 'https://api.pexels.com/v1/search?query=sneaker+streetwear&per_page=7&orientation=square'
const apiKey = import.meta.env.VITE_PEXELS_API_KEY

const baseImage = { src: jordanLogo, alt: 'Jumpman', caption: 'Jordan Brand' }

function Gallery({ onBack }) {
  const [images, setImages] = useState([baseImage])
  const [status, setStatus] = useState(apiKey ? 'loading' : 'error') // 'loading' | 'ready' | 'error'

  useEffect(() => {
    if (!apiKey) return

    const controller = new AbortController()

    fetch(PEXELS_URL, {
      headers: { Authorization: apiKey },
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Pexels request failed (${res.status})`)
        return res.json()
      })
      .then((data) => {
        const fetched = (data.photos || []).map((p) => ({
          src: p.src.medium,
          alt: p.alt || 'Sneaker culture photo',
          caption: `Photo by ${p.photographer}`,
          link: p.photographer_url,
        }))
        setImages([baseImage, ...fetched])
        setStatus('ready')
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Error fetching gallery images from Pexels:', err)
          setStatus('error')
        }
      })

    return () => controller.abort()
  }, [])

  const goBack = (e) => {
    e.preventDefault()
    if (onBack) onBack()
    else window.location.hash = ''
  }

  return (
    <section className="gallery">
      <div className="gallery-header">
        <h2>Jordan Gallery</h2>
        <p>Curated visuals inspired by Jordan sneakers and culture.</p>
        <a href="#" className="btn" onClick={goBack}>Back</a>
      </div>
      {status === 'error' && (
        <p className="gallery-status">Could not load live photos. Set VITE_PEXELS_API_KEY in .env.</p>
      )}
      <div className="gallery-grid">
        {images.map((img, i) => (
          <figure key={i} className="gallery-item">
            <img src={img.src} alt={img.alt} />
            <figcaption>
              {img.link ? (
                <a href={img.link} target="_blank" rel="noreferrer">{img.caption}</a>
              ) : (
                img.caption
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Gallery
