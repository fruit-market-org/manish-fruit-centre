import { fruitList, Mango, Apple, Grapes, Orange, Banana } from "@/components/Fruits";

const PHONE = "9426063376";
const ADDRESS = "43/1, New Fruit Market, Naroda Road, Ahmedabad - 382330";
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("New Fruit Market, Naroda Road, Ahmedabad 382330");

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Manish Fruit Centre home">
            <Mango className="brand-icon" />
            <span className="brand-text">
              Manish Fruit Centre
              <small>&amp; Consultancy</small>
            </span>
          </a>
          <nav className="nav" aria-label="Main">
            <a href="#fruits">Fruits</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Wholesale Fruit Traders · Ahmedabad</p>
              <h1>
                Fresh fruits, <span>in bulk</span>, every single day.
              </h1>
              <p className="lead">
                From the heart of New Fruit Market, Naroda Road, we supply retailers,
                hotels and resellers with fresh, seasonal and imported fruits at
                honest wholesale rates.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href={`tel:+91${PHONE}`}>
                  Call {PHONE}
                </a>
                <a className="btn btn-ghost" href="#fruits">
                  View Fruits
                </a>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="blob" />
              <Mango className="float f1" />
              <Apple className="float f2" />
              <Grapes className="float f3" />
              <Orange className="float f4" />
              <Banana className="float f5" />
            </div>
          </div>
        </section>

        <section id="fruits" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">What we trade</p>
              <h2>Our Fruits</h2>
              <p>Handpicked stock, sourced fresh and supplied in crates and bulk lots.</p>
            </div>
            <ul className="fruit-grid">
              {fruitList.map(({ name, note, Icon, tint }) => (
                <li key={name} className="fruit-card">
                  <div className="fruit-icon" style={{ background: tint }}>
                    <Icon />
                  </div>
                  <h3>{name}</h3>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Why us</p>
              <h2>Trusted wholesale partner</h2>
            </div>
            <div className="features">
              <div className="feature">
                <span className="feature-num">01</span>
                <h3>Fresh Daily Stock</h3>
                <p>New arrivals every morning at New Fruit Market.</p>
              </div>
              <div className="feature">
                <span className="feature-num">02</span>
                <h3>Wholesale Rates</h3>
                <p>Fair, transparent pricing for bulk buyers.</p>
              </div>
              <div className="feature">
                <span className="feature-num">03</span>
                <h3>Seasonal &amp; Imported</h3>
                <p>Indian seasonal favourites and premium imported fruits.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <div className="contact-card">
              <div>
                <p className="eyebrow">Get in touch</p>
                <h2>Visit or call us</h2>
                <p className="contact-sub">
                  For bulk orders, rates and daily availability.
                </p>
              </div>
              <div className="contact-list">
                <div className="contact-item">
                  <span className="label">Phone</span>
                  <a href={`tel:+91${PHONE}`}>+91 {PHONE}</a>
                </div>
                <div className="contact-item">
                  <span className="label">Address</span>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                    {ADDRESS}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} Manish Fruit Centre &amp; Consultancy. All rights reserved.
        </div>
      </footer>
    </>
  );
}
