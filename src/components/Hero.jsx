const bgSparkles = [
  { top: '15%', left: '6%',   dur: '3.2s', delay: '0s'   },
  { top: '72%', left: '4%',   dur: '2.8s', delay: '0.5s' },
  { top: '18%', right: '4%',  dur: '3.5s', delay: '1s'   },
  { top: '80%', right: '7%',  dur: '2.5s', delay: '0.3s' },
  { top: '48%', left: '2%',   dur: '4s',   delay: '1.5s' },
  { top: '10%', left: '52%',  dur: '3s',   delay: '0.8s' },
  { top: '88%', left: '48%',  dur: '3.8s', delay: '0.2s' },
  { top: '35%', right: '2%',  dur: '2.7s', delay: '1.2s' },
  { top: '60%', left: '60%',  dur: '3.3s', delay: '0.6s' },
]

export default function Hero() {
  return (
    <section id="home" className="hero">
      {bgSparkles.map((s, i) => (
        <span
          key={i}
          className="hero__bg-sparkle"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDuration: s.dur,
            animationDelay: s.delay,
          }}
        >✦</span>
      ))}

      <div className="hero__inner">
        <div className="hero__main">
          {/* Left — copy */}
          <div className="hero__content">
            <div className="hero__pill">
              <span className="hero__pill-dot" />
              Handcrafted with love in Faridabad, Haryana
            </div>

            <h1 className="hero__title">
              The Sweet<br />
              <span className="gold">Escape</span>
              <span className="hero__script">by Arshnoor</span>
            </h1>

            <p className="hero__desc">
              Every creation tells a story. Cakes, cookies, brownies &amp; more —
              all baked with love and crafted to make your moments unforgettable.
            </p>

            <div className="hero__btns">
              <a href="#order" className="btn-primary">Order Now ✦</a>
              <a href="#gallery" className="btn-outline">See Gallery →</a>
            </div>
          </div>

          {/* Right — visual */}
          <div className="hero__visual">
            <div className="hero__blob" />
            <div className="hero__cake-wrap">
              <img src="/images/logo.jpeg" alt="The Sweet Escape by Arshnoor" className="hero__logo-img" />
            </div>

            <div className="hero__float-badge hero__float-badge--tl">
              <div className="hero__float-badge-icon">✦</div>
              <div>
                <small>Custom Made</small>
                <strong>Dream Cakes</strong>
              </div>
            </div>

            <div className="hero__float-badge hero__float-badge--br">
              <div className="hero__float-badge-icon">🍪</div>
              <div>
                <small>Bestseller</small>
                <strong>Overloaded Cookies</strong>
              </div>
            </div>

            <span className="hero__sparkle" style={{ top: '10%', left: '10%', animationDuration: '3s', animationDelay: '0s' }}>✦</span>
            <span className="hero__sparkle" style={{ top: '18%', right: '8%', animationDuration: '2.5s', animationDelay: '0.7s', fontSize: '0.6rem' }}>✦</span>
            <span className="hero__sparkle" style={{ bottom: '18%', right: '14%', animationDuration: '3.5s', animationDelay: '1s' }}>✤</span>
            <span className="hero__sparkle" style={{ bottom: '28%', left: '4%', animationDuration: '2.8s', animationDelay: '0.3s', fontSize: '0.6rem' }}>✦</span>
            <span className="hero__sparkle" style={{ top: '60%', right: '5%', animationDuration: '3.2s', animationDelay: '1.5s', fontSize: '0.5rem' }}>✤</span>
          </div>
        </div>

        {/* Stats */}
        <div className="hero__stats">
          <div className="hero__stat">
            <strong>500+</strong>
            <span>Happy Customers</span>
          </div>
          <div className="hero__stat">
            <strong>50+</strong>
            <span>Cake Designs</span>
          </div>
          <div className="hero__stat">
            <strong>100%</strong>
            <span>Made with Love</span>
          </div>
        </div>
      </div>
    </section>
  )
}
