import './DualPromo.css'
import { useEffect, useRef } from 'react'

const promos = [
  {
    title: 'Basketball Sneakers',
    desc: "Performance and legacy. Discover the latest and classic Jordan basketball shoes.",
    img: '/assets/img/basket-promo.jpg',
    cta1: { label: 'Learn more', href: '#gallery', type: 'primary' },
    cta2: { label: 'Shop', href: '#', type: 'secondary' },
  },
  {
    title: 'Streetwear',
    desc: "Elevate your style with Jordan streetwear essentials and collaborations.",
    img: '/assets/img/street-promo.jpg',
    cta1: { label: 'Learn more', href: '#gallery', type: 'primary' },
    cta2: { label: 'Shop', href: '#', type: 'secondary' },
  },
]

function DualPromo() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section className="dual-promo" ref={sectionRef}>
      {promos.map((promo, i) => (
        <div className="promo-card" key={i}>
          {/* image removed to keep clean background-only promo */}
          <div className="promo-card-content">
            <h3>{promo.title}</h3>
            <p>{promo.desc}</p>
            <div className="promo-card-actions">
              <a href={promo.cta1.href} className={`btn btn-primary`}>{promo.cta1.label}</a>
              <a href={promo.cta2.href} className={`btn btn-secondary`}>{promo.cta2.label}</a>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default DualPromo
