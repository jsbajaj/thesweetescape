import useInView from '../hooks/useInView'

export default function About() {
  const [leftRef, leftVisible] = useInView()
  const [rightRef, rightVisible] = useInView()

  return (
    <section id="about" className="about-section">
      <div className="about-section__inner">
        <div
          ref={leftRef}
          className={`about__visual reveal-left${leftVisible ? ' visible' : ''}`}
        >
          <div className="about__blob-1" />
          <div className="about__blob-2" />
          <div className="about__emoji">🧁</div>
          <div className="about__love-badge">
            <div className="about__love-icon">❤️</div>
            <div>
              <small>Always</small>
              <strong>Made with Love</strong>
            </div>
          </div>
        </div>

        <div
          ref={rightRef}
          className={`about__content reveal-right${rightVisible ? ' visible' : ''}`}
        >
          <div className="section-tag">Our Story</div>
          <h2 className="section-title">
            Sweet Beginnings,<br />
            <span className="pink">Sweeter Creations</span>
          </h2>

          <p className="about__lead">
            Hi, I'm <span className="highlight">Arshnoor</span> — a passionate home baker who turned
            a love for sweets into something truly special. What started as baking for family became
            a full-blown obsession with creating edible art that brings joy to every table.
          </p>

          <p className="about__lead">
            Every cake, cookie, and brownie that leaves my kitchen is made from{' '}
            <span className="highlight">the finest ingredients</span>, baked fresh to order,
            and packed with the same care I'd give to my own family.
          </p>

          <div className="about__highlight-box">
            No artificial preservatives, no shortcuts — just pure, honest baking.
            Because you deserve nothing less than the best. 🌸
          </div>

          <div className="about__sig">Arshnoor</div>
        </div>
      </div>
    </section>
  )
}
