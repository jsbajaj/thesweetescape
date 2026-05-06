import { useState } from 'react'
import useInView from '../hooks/useInView'

const products = [
  'Custom Cakes', 'Mini Cookies', 'Brownies', 'Brookies',
  'Cupcakes', 'Chocolate Lollipops', 'Choco Dipped Cookies', 'Overloaded Cookies',
]

const infoItems = [
  { icon: '📍', label: 'Location',        val: 'Faridabad, Haryana' },
  { icon: '📸', label: 'Instagram',       val: '@thesweetescapebyarshnoor' },
  { icon: '⏰', label: 'Order Lead Time', val: '2–3 days minimum' },
  { icon: '🚗', label: 'Delivery',        val: 'Local delivery & pickup available' },
]

export default function Order() {
  const [form, setForm] = useState({ name: '', phone: '', product: '', occasion: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [headerRef, headerVisible] = useInView()
  const [bodyRef,   bodyVisible]   = useInView()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true) }

  return (
    <section id="order" className="order-section">
      <div className="order-section__inner">
        <div
          ref={headerRef}
          className={`order-section__header reveal${headerVisible ? ' visible' : ''}`}
        >
          <div className="section-tag">Order Now</div>
          <h2 className="section-title">
            Start Your <span className="pink">Sweet Journey</span>
          </h2>
          <p className="section-sub">
            Fill in your details and I'll get back to you within a few hours.
            Custom orders require 2–3 days advance notice.
          </p>
        </div>

        <div
          ref={bodyRef}
          className={`order-section__body reveal${bodyVisible ? ' visible' : ''}`}
        >
          {/* Info card */}
          <div className="order-info">
            <div className="order-info__title">Let's create something</div>
            <div className="order-info__script">magical together ✦</div>
            <p className="order-info__lead">
              Fill in your details and I'll get back to you within a few hours.
              Custom orders require 2–3 days advance notice.
            </p>
            <div className="order-info__items">
              {infoItems.map(item => (
                <div key={item.label} className="order-info__item">
                  <div className="order-info__icon">{item.icon}</div>
                  <div>
                    <div className="order-info__label">{item.label}</div>
                    <div className="order-info__val">{item.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form card */}
          <div className="order-form-wrap">
            {submitted ? (
              <div className="order-success">
                <div className="order-success__emoji">🎂</div>
                <h3>Order Received!</h3>
                <p>
                  Thank you, <strong>{form.name}</strong>! I'll reach out to you at{' '}
                  <strong>{form.phone}</strong> within a few hours to confirm your order details.
                </p>
              </div>
            ) : (
              <>
                <div className="order-form__title">Place Your Order</div>
                <p className="order-form__sub">
                  All fields marked * are required. I'll contact you to confirm details.
                </p>
                <form className="order-form" onSubmit={handleSubmit}>
                  <div className="order-form__row">
                    <div className="order-form__field">
                      <label className="order-form__label">Your Name *</label>
                      <input
                        className="order-form__input"
                        name="name"
                        placeholder="e.g. Priya Sharma"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="order-form__field">
                      <label className="order-form__label">Phone Number *</label>
                      <input
                        className="order-form__input"
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="order-form__row">
                    <div className="order-form__field">
                      <label className="order-form__label">Product *</label>
                      <div className="order-form__select-wrap">
                        <select
                          className="order-form__select"
                          name="product"
                          value={form.product}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a product</option>
                          {products.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="order-form__field">
                      <label className="order-form__label">Occasion</label>
                      <input
                        className="order-form__input"
                        name="occasion"
                        placeholder="Birthday, Anniversary…"
                        value={form.occasion}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="order-form__field">
                    <label className="order-form__label">Message / Special Instructions</label>
                    <textarea
                      className="order-form__textarea"
                      name="message"
                      placeholder="Tell me about flavours, design ideas, quantity, delivery date…"
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" className="order-form__submit">
                    Send My Order ✦
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
