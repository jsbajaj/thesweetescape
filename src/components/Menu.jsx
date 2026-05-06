import useInView from '../hooks/useInView'

const items = [
  {
    emoji: '🎂',
    iconBg: '#FCE8F2',
    cardColor: '#D4437C',
    badgeBg: '#FCE8F2',
    badgeColor: '#D4437C',
    badge: 'Most Popular',
    name: 'Custom Cakes',
    subtitle: 'For every occasion',
    desc: 'Stunning, personalized cakes crafted for birthdays, anniversaries, weddings, and any moment worth celebrating.',
    price: 'Starting ₹899',
  },
  {
    emoji: '🍪',
    iconBg: '#FFF8D6',
    cardColor: '#B8880A',
    badgeBg: '#FFF8D6',
    badgeColor: '#B8880A',
    badge: 'Bestseller',
    name: 'Mini Cookies',
    subtitle: 'Bite-sized happiness',
    desc: 'Tiny, perfectly baked cookies with crispy edges and chewy centers — loaded with chocolate chips and love.',
    price: '₹299/dozen',
  },
  {
    emoji: '🍫',
    iconBg: '#F5EAE0',
    cardColor: '#8B5E3C',
    badgeBg: '#F5EAE0',
    badgeColor: '#8B5E3C',
    badge: 'Fan Favourite',
    name: 'Brownies',
    subtitle: 'Rich & fudgy',
    desc: 'Indulgent, gooey chocolate brownies with a crinkly top crust. Every bite is pure dark chocolate bliss.',
    price: 'Starting ₹349',
  },
  {
    emoji: '⭐',
    iconBg: '#E8F4F8',
    cardColor: '#3A8CA8',
    badgeBg: '#E8F4F8',
    badgeColor: '#3A8CA8',
    badge: 'Unique',
    name: 'Brookies',
    subtitle: 'Best of both worlds',
    desc: 'Half brownie. Half cookie. 100% amazing. The ultimate mashup treat that you never knew you needed.',
    price: '₹399/box',
  },
  {
    emoji: '🧁',
    iconBg: '#F0E8FF',
    cardColor: '#8B5CF6',
    badgeBg: '#F0E8FF',
    badgeColor: '#7C3AED',
    badge: 'Customizable',
    name: 'Cupcakes',
    subtitle: 'Tiny celebrations',
    desc: 'Fluffy, beautifully frosted cupcakes perfect for parties, gifts, or just treating yourself. Made to order.',
    price: 'Starting ₹249',
  },
  {
    emoji: '🍭',
    iconBg: '#FFF0E8',
    cardColor: '#E07040',
    badgeBg: '#FFF0E8',
    badgeColor: '#C05A28',
    badge: 'Gift-Perfect',
    name: 'Chocolate Lollipops',
    subtitle: 'Sweet on a stick',
    desc: 'Rich chocolate lollipops in fun shapes and designs — perfect gifts, party favors, and sweet surprises.',
    price: '₹199/box',
  },
  {
    emoji: '🍪',
    iconBg: '#E8F5EE',
    cardColor: '#2E8B5A',
    badgeBg: '#E8F5EE',
    badgeColor: '#2E8B5A',
    badge: 'Premium',
    name: 'Choco Dipped Cookies',
    subtitle: 'Dipped in luxury',
    desc: 'Classic cookies half-dipped in silky rich chocolate for that perfect combination of texture and flavor.',
    price: '₹349/box',
  },
  {
    emoji: '💎',
    iconBg: '#E8F0FF',
    cardColor: '#4A6CF7',
    badgeBg: '#E8F0FF',
    badgeColor: '#4A6CF7',
    badge: 'XL Size',
    name: 'Overloaded Cookies',
    subtitle: 'Go big or go home',
    desc: 'Giant, loaded cookies packed with chocolate chunks, chips, and magic. One is never enough.',
    price: '₹199 each',
  },
]

export default function Menu() {
  const [headerRef, headerVisible] = useInView()

  return (
    <section id="menu" className="menu-section">
      <div className="menu-section__inner">
        <div
          ref={headerRef}
          className={`menu-section__header reveal${headerVisible ? ' visible' : ''}`}
        >
          <div className="section-tag">Our Menu</div>
          <h2 className="section-title">
            Every Bite is a <span className="pink">Sweet Escape</span>
          </h2>
          <p className="section-sub">
            Everything is made fresh, to order. No preservatives. Just pure, handcrafted goodness.
          </p>
        </div>

        <div className="menu-section__grid">
          {items.map((item, i) => (
            <MenuCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MenuCard({ item, index }) {
  const [ref, visible] = useInView()
  const delay = `${(index % 4) * 0.1}s`

  return (
    <div
      ref={ref}
      className={`menu-card reveal${visible ? ' visible' : ''}`}
      style={{ transitionDelay: delay }}
    >
      <div className="menu-card__top-line" style={{ background: item.cardColor }} />
      <div className="menu-card__bg-deco">{item.emoji}</div>
      <span className="menu-card__sparkle1" style={{ color: item.cardColor }}>✦</span>
      <span className="menu-card__sparkle2" style={{ color: item.cardColor }}>✦</span>

      <div className="menu-card__icon-wrap" style={{ background: item.iconBg }}>
        {item.emoji}
      </div>

      <div className="menu-card__badge" style={{ background: item.badgeBg, color: item.badgeColor }}>
        {item.badge}
      </div>

      <div className="menu-card__name">{item.name}</div>
      <div className="menu-card__subtitle" style={{ color: item.cardColor }}>{item.subtitle}</div>
      <p className="menu-card__desc">{item.desc}</p>

      <div className="menu-card__footer">
        <span className="menu-card__price" style={{ color: item.cardColor }}>{item.price}</span>
        <a
          href="#order"
          className="menu-card__order"
          style={{ color: item.cardColor, background: item.badgeBg }}
          onMouseEnter={e => { e.currentTarget.style.background = item.cardColor; e.currentTarget.style.color = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.background = item.badgeBg; e.currentTarget.style.color = item.cardColor }}
        >
          Order →
        </a>
      </div>
    </div>
  )
}
