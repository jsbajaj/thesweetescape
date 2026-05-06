import { useState, useEffect, useCallback } from 'react'
import { galleryItems } from '../data/galleryItems'

const CATS = ['ALL', 'CAKES', 'BROWNIES', 'CUPCAKES', 'COOKIES']

export default function GalleryPage({ onClose, initialIdx }) {
  const [filter, setFilter] = useState('ALL')
  const [lightboxIdx, setLightboxIdx] = useState(initialIdx ?? null)

  const filtered = filter === 'ALL' ? galleryItems : galleryItems.filter(i => i.cat === filter)

  useEffect(() => {
    if (initialIdx != null) {
      setFilter('ALL')
      setLightboxIdx(initialIdx)
    }
  }, [initialIdx])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const closeLightbox = useCallback(() => setLightboxIdx(null), [])
  const prev = useCallback(() => setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length), [filtered.length])
  const next = useCallback(() => setLightboxIdx(i => (i + 1) % filtered.length), [filtered.length])

  useEffect(() => {
    if (lightboxIdx === null) return
    const handler = e => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIdx, closeLightbox, prev, next])

  return (
    <div className="gallery-page">
      {/* Header */}
      <div className="gallery-page__header">
        {/* Top nav row */}
        <div className="gallery-page__nav">
          <div className="gallery-page__nav-left">
            <button className="gallery-page__back" onClick={onClose}>
              ← Back
            </button>
            <span className="gallery-page__brand">The Sweet Escape</span>
          </div>
          <a href="#order" className="btn-primary gallery-page__order-cta" onClick={onClose}>
            Order Now ✦
          </a>
        </div>

        {/* Title */}
        <div className="gallery-page__title-row">
          <div className="section-tag">Our Gallery</div>
          <h1 className="gallery-page__heading">
            Every <span className="gold">Creation</span>
          </h1>
          <p className="gallery-page__sub">
            {galleryItems.length} handcrafted pieces — click any photo to open it
          </p>
        </div>

        {/* Filter tabs */}
        <div className="gallery-page__filters">
          {CATS.map(cat => (
            <button
              key={cat}
              className={`gallery-page__filter${filter === cat ? ' gallery-page__filter--active' : ''}`}
              onClick={() => { setFilter(cat); setLightboxIdx(null) }}
            >
              {cat}
              <span className="gallery-page__filter-count">
                {cat === 'ALL' ? galleryItems.length : galleryItems.filter(i => i.cat === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="gallery-page__grid">
        {filtered.map((item, i) => (
          <div
            key={item.src}
            className="gallery-page__card"
            onClick={() => setLightboxIdx(i)}
          >
            <img src={item.src} alt={item.name} loading="lazy" />
            <div className="gallery-page__card-overlay">
              <span className="gallery-page__card-name">{item.name}</span>
              <span className="gallery-page__card-cat">{item.cat}</span>
            </div>
            <div className="gallery-page__card-zoom">🔍</div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox__close" onClick={closeLightbox}>✕</button>

          <button
            className="lightbox__nav lightbox__nav--prev"
            onClick={e => { e.stopPropagation(); prev() }}
          >‹</button>

          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <img
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].name}
              className="lightbox__img"
            />
            <div className="lightbox__info">
              <div className="lightbox__info-text">
                <span className="lightbox__name">{filtered[lightboxIdx].name}</span>
                <span className="lightbox__cat">{filtered[lightboxIdx].cat}</span>
              </div>
              <span className="lightbox__counter">{lightboxIdx + 1} / {filtered.length}</span>
              <a
                href="#order"
                className="lightbox__order-btn"
                onClick={onClose}
              >
                Order This ✦
              </a>
            </div>
          </div>

          <button
            className="lightbox__nav lightbox__nav--next"
            onClick={e => { e.stopPropagation(); next() }}
          >›</button>
        </div>
      )}
    </div>
  )
}