import { useState, useEffect } from 'react'

export default function Navbar({ onGalleryOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <a href="#home" className="navbar__logo">The Sweet Escape</a>

      <ul className={`navbar__links${menuOpen ? ' navbar__links--open' : ''}`}>
        <li><a href="#home" onClick={close}>Home</a></li>
        <li><a href="#about" onClick={close}>About</a></li>
        <li><a href="#menu" onClick={close}>Menu</a></li>
        <li>
          <button
            className="navbar__gallery-link"
            onClick={() => { onGalleryOpen(); close() }}
          >
            Gallery
          </button>
        </li>
        <li className="navbar__links-mobile-cta">
          <a href="#order" className="btn-primary" onClick={close}>Order Now ✦</a>
        </li>
      </ul>

      <a href="#order" className="btn-primary navbar__cta">Order Now ✦</a>

      <button
        className={`navbar__hamburger${menuOpen ? ' navbar__hamburger--open' : ''}`}
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}