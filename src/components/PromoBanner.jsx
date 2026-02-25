import { useState, useEffect } from 'react'
import './PromoBanner.css'

function PromoBanner() {
  const [headlines, setHeadlines] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  // Cache y control de frecuencia
  const CACHE_KEY = 'promo_headlines_v2' // Cambio de versión para limpiar caché viejo
  const CACHE_TTL_MS = 30 * 60 * 1000 // 30 min para considerar "vigente"
  const MIN_REFRESH_MS = 10 * 60 * 1000 // no refrescar más seguido que cada 10 min

  // Fuentes RSS (más podrán añadirse)
  const SOURCES = [
    { name: 'SneakerNews Air Jordan', url: 'https://sneakernews.com/category/air-jordan/feed/' },
    { name: 'KicksOnFire', url: 'https://www.kicksonfire.com/feed/' },
    { name: 'Nice Kicks', url: 'https://www.nicekicks.com/feed/' },
    { name: 'Hypebeast', url: 'https://hypebeast.com/feed' },
  ]

  const fallbackMessages = [
    "🏀 New Air Jordan 1 collection available now",
    "⚡ Jordan Brand presents the Retro 2025 line",
    "🔥 Exclusive: Air Jordan 4 'Bred' back in stock",
    "✨ Discover the story behind every pair of Jordans",
    "🎯 Jordan x Nike: Innovation that transcends sports",
    "🌟 Air Jordan 11 'Concord' - The timeless classic"
  ]



  useEffect(() => {
    // Proxies con CORS habilitado (probados en orden)
    const proxyBuilders = [
      (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
      (u) => `https://cors.isomorphic-git.org/${u}`,
      (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`,
      (u) => `https://thingproxy.freeboard.io/fetch/${u}`,
      (u) => `https://r.jina.ai/http/${u.replace(/^https?:\/\//, '')}`,
    ]

    const fetchRssWithProxies = async (source) => {
      const start = performance.now()
      for (const build of proxyBuilders) {
        try {
          const res = await fetch(build(source.url))
          if (!res.ok) continue
          const text = await res.text()
          if (!text) continue
          const parser = new DOMParser()
          const doc = parser.parseFromString(text, 'application/xml')
          const items = Array.from(doc.querySelectorAll('item'))
          if (!items.length) continue
          
          // Filtrar solo noticias relacionadas con Jordan (más flexible)
          const titles = items
            .slice(0, 20) // Tomar más items antes de filtrar
            .map((item) => item.querySelector('title')?.textContent?.trim() || '')
            .filter((title) => {
              const lowerTitle = title.toLowerCase()
              return lowerTitle.includes('jordan') || 
                     lowerTitle.includes(' aj ') || 
                     lowerTitle.includes('aj1') ||
                     lowerTitle.includes('aj2') ||
                     lowerTitle.includes('aj3') ||
                     lowerTitle.includes('aj4') ||
                     lowerTitle.includes('jumpman') ||
                     lowerTitle.includes('air jordan')
            })
            .slice(0, 8)
            .map((title) => `📰 ${title}`)
          
          if (!titles.length) continue
          return { titles, latencyMs: Math.round(performance.now() - start), source }
        } catch (_) {
          continue
        }
      }
      return null
    }

    const unique = (arr) => Array.from(new Set(arr.filter(Boolean)))

    const loadFromCache = () => {
      try {
        const raw = localStorage.getItem(CACHE_KEY)
        if (!raw) return null
        const cached = JSON.parse(raw)
        return cached
      } catch {
        return null
      }
    }

    const saveToCache = (items, fastestSource) => {
      try {
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ items, ts: Date.now(), fastestSource })
        )
      } catch {}
    }

    const fetchAllSources = async (preferredFirst) => {
      const promises = preferredFirst.map((s) => fetchRssWithProxies(s))

      // Primer éxito para mostrar rápido
      const firstSuccess = await new Promise((resolve) => {
        let pending = promises.length
        let resolved = false
        promises.forEach((p) => {
          p.then((res) => {
            if (!resolved && res && res.titles?.length) {
              resolved = true
              resolve(res)
            }
          }).catch(() => {}).finally(() => {
            pending -= 1
            if (pending === 0 && !resolved) resolve(null)
          })
        })
      })

      if (firstSuccess) {
        setHeadlines(firstSuccess.titles)
        setLoading(false)
        saveToCache(firstSuccess.titles, firstSuccess.source.name)
      } else {
        setHeadlines(fallbackMessages)
        setLoading(false)
      }

      // Completar con el resto cuando terminen
      const settled = await Promise.allSettled(promises)
      const allTitles = unique(
        settled
          .map((r) => (r.status === 'fulfilled' && r.value ? r.value.titles : []))
          .flat()
      )
      if (allTitles.length > 0) {
        setHeadlines(allTitles)
        const fastest = settled
          .filter((r) => r.status === 'fulfilled' && r.value)
          .sort((a, b) => a.value.latencyMs - b.value.latencyMs)[0]?.value?.source
        saveToCache(allTitles, fastest?.name)
      } else if (headlines.length === 0) {
        // Si no se encontró nada relacionado con Jordan, usar fallback
        setHeadlines(fallbackMessages)
      }
    }

    const cached = loadFromCache()
    const now = Date.now()
    if (cached?.items?.length) {
      setHeadlines(cached.items)
      setLoading(false)
    }

    // Control de frecuencia: si el cache es reciente, no refrescar
    if (cached && now - cached.ts < MIN_REFRESH_MS) return

    // Ordenar fuentes priorizando la más rápida anterior
    const preferred = cached?.fastestSource
      ? [
          ...SOURCES.filter((s) => s.name === cached.fastestSource),
          ...SOURCES.filter((s) => s.name !== cached.fastestSource),
        ]
      : SOURCES

    fetchAllSources(preferred)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setIsVisible(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Check initial position

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (headlines.length > 0) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % headlines.length)
      }, 5000) // Cambia cada 5 segundos

      return () => clearInterval(interval)
    }
  }, [headlines.length])

  if (loading) {
    return (
      <div className={`promo-banner ${isVisible ? 'promo-banner-visible' : ''}`}>
        <div className="promo-content">
          <p className="promo-text">⏳ Loading news...</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`promo-banner ${isVisible ? 'promo-banner-visible' : ''}`}>
      <div className="promo-content">
        <div className="promo-simple-container">
          <p key={currentIndex} className="promo-text promo-text-animated">
            {headlines[currentIndex]}
          </p>
        </div>
      </div>
    </div>
  )
}

export default PromoBanner

