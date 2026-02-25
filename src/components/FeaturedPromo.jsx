import './FeaturedPromo.css'
import jordanLogo from '../../assets/img/0139937c2f641ab61fd020844ccfd459.png'

function FeaturedPromo({ onNavigate }) {
  const goToGallery = (e) => {
    e.preventDefault()
    if (onNavigate) onNavigate('gallery')
    else window.location.hash = '#gallery'
  }

  return (
    <section className="featured-promo">
      <div className="promo-media">
        <img src={jordanLogo} alt="Jordan Brand" />
      </div>
      <div className="promo-copy">
        <h2>Airness Collections</h2>
        <p>Explore iconic Jordan sneakers, campaigns, and brand moments.</p>
        <div className="promo-actions">
          <a href="#gallery" onClick={goToGallery} className="btn btn-primary">View Gallery</a>
          <a href="#" className="btn btn-secondary" onClick={goToGallery}>Shop Jordan</a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedPromo
