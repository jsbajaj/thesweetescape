const row1 = [
  'Occasion Cakes', 'Birthday Cakes', 'Custom Cakes', 'Mini Cookies',
  'Fudgy Brownies', 'Brookies', 'Cupcakes', 'Chocolate Lollipops', 'Choco Dipped Cookies',
  'Occasion Cakes', 'Birthday Cakes', 'Custom Cakes', 'Mini Cookies',
  'Fudgy Brownies', 'Brookies', 'Cupcakes', 'Chocolate Lollipops', 'Choco Dipped Cookies',
]

const row2 = [
  'Birthday Cakes', 'Occasion Cakes', 'Overloaded Cookies', 'Choco Dipped Cookies',
  'Chocolate Lollipops', 'Cupcakes', 'Brookies', 'Fudgy Brownies', 'Mini Cookies', 'Custom Cakes',
  'Birthday Cakes', 'Occasion Cakes', 'Overloaded Cookies', 'Choco Dipped Cookies',
  'Chocolate Lollipops', 'Cupcakes', 'Brookies', 'Fudgy Brownies', 'Mini Cookies', 'Custom Cakes',
]

export default function Marquee() {
  return (
    <div className="marquee-section">
      <div className="marquee-row marquee-row--dark">
        <div className="marquee-track">
          {row1.map((item, i) => (
            <span key={i} className="marquee-item">
              {item}<span className="sep"> ✦ </span>
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-row marquee-row--mid">
        <div className="marquee-track marquee-track--reverse">
          {row2.map((item, i) => (
            <span key={i} className="marquee-item marquee-item--script">
              {item}<span className="sep"> 🌸 </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
