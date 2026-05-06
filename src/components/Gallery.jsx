import { useState } from 'react'
import useInView from '../hooks/useInView'
import { galleryItems } from '../data/galleryItems'

const loopItems = [...galleryItems, ...galleryItems]

export default function Gallery({ onImageClick, onGalleryPageOpen }) {
  const [paused, setPaused] = useState(false)
  const [headerRef, headerVisible] = useInView()

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-section__inner">
        <div
          ref={headerRef}
          className={`gallery-section__header reveal${headerVisible ? ' visible' : ''}`}
        >
          <div className="section-tag">Our Gallery</div>
          <h2 className="section-title">
            A Feast for the <span className="gold">Eyes</span>
          </h2>
          <p className="section-sub">
            Every creation is made with love. Hover to pause, click any photo to open it.
          </p>
        </div>
      </div>

      <div
        className="gallery__belt-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="gallery__fade gallery__fade--left"  />
        <div className="gallery__fade gallery__fade--right" />

        <div className={`gallery__belt${paused ? ' gallery__belt--paused' : ''}`}>
          {loopItems.map((item, i) => (
            <button
              key={i}
              className="gallery__card"
              onClick={() => onImageClick(i % galleryItems.length)}
              aria-label={`View ${item.name}`}
            >
              <div className="gallery__card-inner">
                <img
                  className="gallery__card-img"
                  src={item.src}
                  alt={item.name}
                  loading="lazy"
                />
                <div className="gallery__card-cat-pill">{item.cat}</div>
                <div className="gallery__card-overlay">
                  <div className="gallery__card-name">{item.name}</div>
                  <div className="gallery__card-subcat">{item.cat}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-section__inner">
        <div className="gallery__footer-row">
          <button className="gallery__view-all-btn" onClick={onGalleryPageOpen}>
            View All {galleryItems.length} Photos →
          </button>
          <p className="gallery__ig-cta">
            Follow us on Instagram{' '}
            <a
              href="https://www.instagram.com/thesweetescapebyarshnoor/"
              target="_blank"
              rel="noopener noreferrer"
            >
              @thesweetescapebyarshnoor
            </a>{' '}
            for more ✦
          </p>
        </div>
      </div>
    </section>
  )
}