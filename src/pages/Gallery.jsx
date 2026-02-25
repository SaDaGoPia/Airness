import './Gallery.css'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

const images = [
  { src: jordanLogo, alt: 'Jumpman', caption: 'Jordan Brand' },
  { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 1', caption: 'Air Jordan style' },
  { src: 'https://images.unsplash.com/photo-1519741491041-7d23fa06b27e?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 2', caption: 'Courtside' },
  { src: 'https://images.unsplash.com/photo-1517714606400-0cbf1096216e?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 3', caption: 'Streetwear vibes' },
  { src: 'https://images.unsplash.com/photo-1520962922320-9f08dbae6a3a?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 4', caption: 'Retro palette' },
  { src: 'https://images.unsplash.com/photo-1544441892-0df59c03719c?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 5', caption: 'Monochrome set' },
  { src: 'https://images.unsplash.com/photo-1519741491041-97820a0e64dc?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 6', caption: 'Lifestyle' },
  { src: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=800&auto=format&fit=crop', alt: 'Sneaker 7', caption: 'In the lab' },
]

function Gallery({ onBack }) {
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
      <div className="gallery-grid">
        {images.map((img, i) => (
          <figure key={i} className="gallery-item">
            <img src={img.src} alt={img.alt} />
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Gallery
