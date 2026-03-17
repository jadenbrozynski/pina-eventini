import { useState, useEffect } from 'react'
import './App.css'
import pinaLogo from './assets/pina-logo.png'
import foodTruck from './assets/food-truck.jpg'
import authenticFood from './assets/authentic-food.jpg'
import foodPhoto from './assets/food-photo.jpg'
import heroNew from './assets/hero-new.jpg'
import eventiniLogo from './assets/eventini-logo.png'
import food1 from './assets/food1.jpg'
import food2 from './assets/food2.jpg'
import food3 from './assets/food3.jpg'
import food4 from './assets/food4.jpg'
import food5 from './assets/food5.jpg'
import food6 from './assets/food6.jpg'
import food7 from './assets/food7.jpg'
import food8 from './assets/food8.jpg'
import food9 from './assets/food9.jpg'

const BOOKING_URL = 'https://eventini.io/provider/CK5slCsc0Z1EL8dIPUxc'

const MENU_PLATES = [
  { name: 'Quesabirria Plate', price: 16 },
  { name: 'Combo Plate', price: 14, note: 'Cheese enchilada, chicken chimi & your choice of taco' },
  { name: 'Piña Pastor Taco Plate (3)', price: 14 },
  { name: 'Taco Plate (3)', price: 13 },
  { name: 'Tacos Dorados Plate (3)', price: 13 },
  { name: 'Enchilada Plate', price: 13 },
  { name: 'Chimichanga Plate (2)', price: 13 },
  { name: 'Burrito Plate', price: 13 },
  { name: 'Quesadilla Plate', price: 13 },
  { name: 'Torta Plate', price: 13 },
]

const MENU_SIDES = [
  { name: 'Nachos', price: 13 },
  { name: 'Carne Asada Fries', price: 14 },
  { name: 'Guacamole & Chips', price: 9 },
  { name: 'Elote / Mexican Street Corn', price: 8 },
]

const MEATS = ['Chicken', 'Beef', 'Carnitas', 'Pastor', 'Steak (+$1)', 'Barbacoa (+$1)']

const SCHEDULE = [
  { day: 'Mon', slots: [
    { time: '11:15am–2pm', location: 'Franklin Aurora', address: '4202 W Oakwood Park Cir' },
    { time: '4–8pm', location: 'Noble Brothers', address: 'Waterford' },
    { time: '11:15am–6pm', location: 'Twin Lakes Citgo' },
    { time: '11:15am–6pm', location: 'Burlington Menards' },
  ]},
  { day: 'Tue', slots: [
    { time: '12–6pm', location: 'Union Grove Quick Mart' },
    { time: '11:15am–6pm', location: 'Burlington Menards' },
    { time: '11:15am–6pm', location: 'Twin Lakes Citgo' },
  ]},
  { day: 'Wed', slots: [
    { time: '11:15am–6pm', location: 'Lakeview Shell', address: 'Muskego' },
    { time: '11:15am–6pm', location: 'Twin Lakes Citgo' },
    { time: '11:15am–6pm', location: 'Burlington Menards' },
  ]},
  { day: 'Thu', slots: [
    { time: '11am–6pm', location: 'Hales Corners Service', address: '5403 S 108th St' },
    { time: '11:15am–6pm', location: 'Muskego Rozmans Truvalue' },
    { time: '11:15am–6pm', location: 'Burlington Menards' },
  ]},
  { day: 'Fri', slots: [
    { time: '11:15am–6pm', location: 'Burlington Menards' },
    { time: '11:15am–7pm', location: 'Greenridge Center', address: 'Mukwonago' },
    { time: '11:15am–7pm', location: 'Twin Lakes Citgo' },
  ]},
  { day: 'Sat', slots: [
    { time: '11:15am–6pm', location: 'Twin Lakes Citgo' },
    { time: '11am–6pm', location: 'Hales Corners Service', address: '5403 S 108th St' },
    { time: '11:15am–6pm', location: 'Burlington Menards' },
  ]},
  { day: 'Sun', slots: [] },
]

const FAMILY = [
  { name: "Piña Cocina & Cantina", tag: "Our Restaurant", desc: "Our brick-and-mortar home — scratch-made cuisine from Jalisco & Guanajuato recipes.", href: "https://www.pinacocina.com", address: "1558 Raynor Ave, Franksville, WI" },
  { name: "Raúl's Taco Shop", tag: "Partner", desc: "Famous tacos and authentic Mexican favorites on Milwaukee's East Side.", href: "https://raulstacoshopmke.com/home", address: "1000 E Locust St, Milwaukee, WI" },
  { name: "Los Mariachis", tag: "Partner", desc: "Authentic Mexican dining since 1991 — fresh daily salsas and signature grilled plates.", href: "https://www.losmariachismilwaukee.com", address: "4305 W Layton Ave, Greenfield, WI" },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      if (window.scrollY > 40) setMenuOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ========== NAV ========== */}
      <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <img src={pinaLogo} alt="Piña Mexican Eats" />
          </a>
          <div className="nav-mobile-tabs">
            <a href="#about" className="nav-mobile-tab">About</a>
            <a href="#schedule" className="nav-mobile-tab">Schedule</a>
            <a href="#menu" className="nav-mobile-tab">Menu</a>
          </div>
          <div className="nav-glass-group">
            <a href="#menu" className="nav-glass-link">Menu</a>
            <a href="#events" className="nav-glass-link">Events</a>
            <a href="#about" className="nav-glass-link">About</a>
            <a href="#schedule" className="nav-glass-link">Find Us</a>
            <a href="#locations" className="nav-glass-link">Locations</a>
            <a href="#reviews" className="nav-glass-link">Reviews</a>
            <a href="https://www.mypineapplecafe.com/Pina-Mexican-Eats-Food-Truck-Menu" target="_blank" rel="noopener noreferrer" className="nav-glass-link">Order Online</a>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="nav-cta-glass">
            Book Truck
            <img src={eventiniLogo} className="btn-eventini-logo" alt="Eventini" />
          </a>
          <button
            className={`nav-hamburger${menuOpen ? ' nav-hamburger--open' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <>
          <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)} />
          <div className="mobile-menu-panel">
            <a href="#menu" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Menu</a>
            <a href="#events" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Events</a>
            <a href="#about" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#schedule" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Find Us</a>
            <a href="#locations" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Locations</a>
            <a href="#reviews" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="https://www.mypineapplecafe.com/Pina-Mexican-Eats-Food-Truck-Menu" target="_blank" rel="noopener noreferrer" className="mobile-menu-link" onClick={() => setMenuOpen(false)}>Order Online</a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mobile-menu-cta" onClick={() => setMenuOpen(false)}>Book The Truck</a>
          </div>
        </>
      )}

      {/* ========== HERO ========== */}
      <section className="hero">
        <div className="hero-bg">
          <img src={heroNew} alt="" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-glass-card">
            <h1 className="hero-title">
              Authentic Mexican Food<br /><span className="hero-accent">Made From Scratch</span>
            </h1>
            <p className="hero-subtitle">
              Fresh & never frozen. Bold, homemade Mexican flavors straight to
              you — at events, festivals, and private gatherings.
            </p>
          </div>
          <div className="hero-actions">
            <a
              href="https://www.mypineapplecafe.com/Pina-Mexican-Eats-Food-Truck-Menu"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Order Online
              <img src={eventiniLogo} className="btn-eventini-logo" alt="Eventini" />
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Book The Truck
              <img src={eventiniLogo} className="btn-eventini-logo" alt="Eventini" />
            </a>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="hero-scroll-dot" />
        </div>
      </section>

      {/* ========== MENU ========== */}
      <section className="section" id="menu">
        <div className="container">
          <div className="text-center">
            <span className="label-pill">Our Menu</span>
            <h2 className="heading-lg">Piña's Menu</h2>
            <p className="body-text" style={{ maxWidth: 480, margin: '0 auto' }}>
              Every plate served with rice & beans. All made from scratch, fresh & never frozen.
            </p>
          </div>
          <div className="menu-grid">
            <div className="menu-col">
              <h3 className="menu-heading">Plates</h3>
              {MENU_PLATES.map((item) => (
                <div className="menu-item" key={item.name}>
                  <div className="menu-item-info">
                    <span className="menu-item-name">{item.name}</span>
                    {item.note && <span className="menu-item-note">{item.note}</span>}
                  </div>
                  <div className="menu-item-dots" />
                  <span className="menu-item-price">${item.price}</span>
                </div>
              ))}
            </div>
            <div className="menu-col">
              <h3 className="menu-heading">Sides & Extras</h3>
              {MENU_SIDES.map((item) => (
                <div className="menu-item" key={item.name}>
                  <div className="menu-item-info">
                    <span className="menu-item-name">{item.name}</span>
                  </div>
                  <div className="menu-item-dots" />
                  <span className="menu-item-price">${item.price}</span>
                </div>
              ))}
              <h3 className="menu-heading" style={{ marginTop: 32 }}>Choice of Meat</h3>
              <div className="meat-tags">
                {MEATS.map((m) => (
                  <span className="meat-tag" key={m}>{m}</span>
                ))}
              </div>
              <a
                href="https://www.mypineapplecafe.com/Pina-Mexican-Eats-Food-Truck-Menu"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ marginTop: 28 }}
              >
                Order Online
                <img src={eventiniLogo} className="btn-eventini-logo" alt="Eventini" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== BOOK THE TRUCK CTA ========== */}
      <section className="section section--dark" id="events">
        <div className="container">
          <div className="cta-split">
            <div className="cta-text">
              <span className="label-pill label-pill--ondark">Private Events</span>
              <h2 className="heading-lg heading-lg--white">
                Bring Piña to Your Next Event
              </h2>
              <p className="body-text body-text--muted">
                Whether it's a corporate function, wedding, graduation, or
                backyard bash — our food truck makes a statement.
              </p>
              <ul className="check-list">
                {['Custom menus', 'Events of all sizes', 'Full-service catering', 'All of Wisconsin'].map(
                  (t) => (
                    <li key={t}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--pina-yellow)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t}
                    </li>
                  ),
                )}
              </ul>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book The Truck
                <img src={eventiniLogo} className="btn-eventini-logo" alt="Eventini" />
              </a>
            </div>
            <div className="cta-img-wrap">
              <img src={heroNew} alt="Piña Food Truck at an event" />
            </div>
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-images">
              <div className="about-img-main">
                <img src={foodPhoto} alt="Piña Mexican Eats Food Truck" />
              </div>
              <div className="about-img-float">
                <img src={foodTruck} alt="Piña Food Truck" />
              </div>
            </div>
            <div className="about-text">
              <span className="label-pill">Our Story</span>
              <h2 className="heading-lg">
                Bringing the Heat
                <br />
                <span className="text-gold">Since Day One</span>
              </h2>
              <p className="body-text">
                Piña Mexican Eats is more than a food truck — it's a passion for
                authentic Mexican cuisine made the way it should be. Every dish
                is crafted from scratch using fresh, never-frozen ingredients.
              </p>
              <p className="body-text">
                From sizzling tacos to loaded burritos, we bring the full
                experience to corporate events, weddings, graduations, and
                community gatherings across Milwaukee and beyond.
              </p>
              <div className="stat-row">
                <div className="stat-block">
                  <span className="stat-val">100%</span>
                  <span className="stat-lbl">Fresh</span>
                </div>
                <div className="stat-block">
                  <span className="stat-val">Scratch</span>
                  <span className="stat-lbl">Made</span>
                </div>
                <div className="stat-block">
                  <span className="stat-val">Never</span>
                  <span className="stat-lbl">Frozen</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOD GALLERY ========== */}
      <section className="food-gallery">
        <div className="gallery-scroller">
          <div className="gallery-track">
            {[food1, food2, food3, food4, food5, food6, food7, food8, food9, food1, food2, food3, food4, food5, food6, food7, food8, food9].map((src, i) => (
              <div className="gallery-item" key={i}>
                <img src={src} alt="Piña Mexican Eats food" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WEEKLY SCHEDULE ========== */}
      <section className="section section--dark" id="schedule">
        <div className="container">
          <div className="text-center">
            <span className="label-pill label-pill--ondark">Find Us</span>
            <h2 className="heading-lg heading-lg--white">Weekly Calendar</h2>
            <p className="body-text body-text--muted" style={{ maxWidth: 460, margin: '0 auto' }}>
              Multiple trucks across Southeast Wisconsin. Here's where to find us.
            </p>
          </div>
          <div className="schedule-grid">
            {SCHEDULE.map((d) => (
              <div className={`schedule-day${d.slots.length === 0 ? ' schedule-day--off' : ''}`} key={d.day}>
                <div className="schedule-day-name">{d.day}</div>
                {d.slots.length === 0 ? (
                  <span className="schedule-closed">Closed</span>
                ) : (
                  <div className="schedule-slots">
                    {d.slots.map((s, i) => (
                      <div className="schedule-slot" key={i}>
                        <span className="slot-time">{s.time}</span>
                        <span className="slot-loc">{s.location}</span>
                        {s.address && <span className="slot-addr">{s.address}</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FAMILY / LOCATIONS ========== */}
      <section className="section" id="locations">
        <div className="container">
          <div className="text-center">
            <span className="label-pill">The Piña Family</span>
            <h2 className="heading-lg">Visit Our Locations</h2>
          </div>
          <div className="family-grid">
            {FAMILY.map((r) => (
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="family-card" key={r.name}>
                <span className="family-tag">{r.tag}</span>
                <h3 className="family-name">{r.name}</h3>
                <p className="family-desc">{r.desc}</p>
                <span className="family-addr">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {r.address}
                </span>
                <span className="family-link">
                  Visit Website
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ========== REVIEWS ========== */}
      <section className="section section--warm" id="reviews">
        <div className="container">
          <div className="text-center">
            <span className="label-pill">Google Reviews</span>
            <h2 className="heading-lg">Trusted Across Wisconsin</h2>
            <p className="body-text">
              <strong style={{ color: 'var(--pina-yellow-dark)' }}>★ 4.6</strong> — 400+ reviews on Google
            </p>
          </div>
        </div>
        <div className="review-scroller">
          <div className="review-track">
            {[
              { name: 'Stephanie C.', text: 'Very quick service, clean restaurant, friendly service. Food was good!', stars: 5 },
              { name: 'Arn S.', text: 'My wife and I have eaten here several times — it is our new favorite Mexican restaurant.', stars: 5 },
              { name: 'Jerry B.', text: 'Awesome authentic Mexican food! Other Mexican restaurants have good food, but Piña has great food!!', stars: 5 },
              { name: 'Abby C.', text: 'Great service and food came out wicked fast! We will definitely be back for some more delicious food!', stars: 5 },
              { name: 'Len D.', text: 'Delightful ambience, great food.', stars: 5 },
              { name: 'Kyle M.', text: 'Ate here with my girlfriend. Amazing food and service.', stars: 5 },
              { name: 'Michael W.', text: 'An excellent adventure on a late Saturday afternoon. Great tasting and served fast.', stars: 5 },
              { name: 'L G.', text: 'Popular, good service, fair prices, and delicious food.', stars: 5 },
              { name: 'Stephanie C.', text: 'Very quick service, clean restaurant, friendly service. Food was good!', stars: 5 },
              { name: 'Arn S.', text: 'My wife and I have eaten here several times — it is our new favorite Mexican restaurant.', stars: 5 },
              { name: 'Jerry B.', text: 'Awesome authentic Mexican food! Other Mexican restaurants have good food, but Piña has great food!!', stars: 5 },
              { name: 'Abby C.', text: 'Great service and food came out wicked fast! We will definitely be back for some more delicious food!', stars: 5 },
              { name: 'Len D.', text: 'Delightful ambience, great food.', stars: 5 },
              { name: 'Kyle M.', text: 'Ate here with my girlfriend. Amazing food and service.', stars: 5 },
              { name: 'Michael W.', text: 'An excellent adventure on a late Saturday afternoon. Great tasting and served fast.', stars: 5 },
              { name: 'L G.', text: 'Popular, good service, fair prices, and delicious food.', stars: 5 },
            ].map((r, i) => (
              <div className="review-card" key={i}>
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
                <p className="review-text">"{r.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">{r.name.charAt(0)}</div>
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-source">Google Review</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <img src={pinaLogo} alt="Piña Mexican Eats" className="footer-logo" />
              <p className="footer-desc">Authentic Mexican food made from scratch, fresh & never frozen.</p>
              <div className="footer-socials">
                <a href="https://facebook.com/PinaFoodTruck/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
                <a href="https://instagram.com/pinamexicaneats" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Quick Links</h4>
              <a href="#menu">Menu</a>
              <a href="#schedule">Weekly Calendar</a>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book The Truck</a>
            </div>
            <div className="footer-col">
              <h4>Our Family</h4>
              <a href="https://www.pinacocina.com" target="_blank" rel="noopener noreferrer">Piña Cocina & Cantina</a>
              <a href="https://raulstacoshopmke.com/home" target="_blank" rel="noopener noreferrer">Raúl's Taco Shop</a>
              <a href="https://www.losmariachismilwaukee.com" target="_blank" rel="noopener noreferrer">Los Mariachis</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Piña Mexican Eats. All rights reserved.</p>
            <div className="eventini-pill">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
              Eventini Solutions
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
