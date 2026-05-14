import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import packages from "../data/packageData";

/* ─── Inline styles / animation keyframes injected once ─── */
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #c9a96e;
    --gold-light: #e8d5b0;
    --gold-dark: #8a6d3b;
    --ink: #0d0d0d;
    --cream: #faf8f4;
    --muted: #6b6560;
    --card-bg: #ffffff;
    --section-bg: #f5f2ed;
    --font-display: 'Cormorant Garamond', Georgia, serif;
    --font-body: 'Outfit', sans-serif;
    --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
    --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  body { font-family: var(--font-body); background: var(--cream); color: var(--ink); overflow-x: hidden; }

  /* ── Keyframes ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(40px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideLeft {
    from { opacity: 0; transform: translateX(60px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.92); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes parallaxDrift {
    0%   { transform: scale(1.08) translateY(0); }
    100% { transform: scale(1.08) translateY(-30px); }
  }
  @keyframes lineGrow {
    from { width: 0; }
    to   { width: 80px; }
  }
  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); }
    50%       { box-shadow: 0 0 0 12px rgba(201,169,110,0); }
  }
  @keyframes cardHoverGlow {
    from { box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    to   { box-shadow: 0 20px 60px rgba(201,169,110,0.22); }
  }
  @keyframes floatBadge {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-6px); }
  }

  /* ── Hero ── */
  .hero-section {
    position: relative;
    height: 100vh;
    min-height: 600px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hero-img {
    position: absolute; inset: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    animation: parallaxDrift 12s ease-in-out infinite alternate;
    will-change: transform;
  }
  .hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.7) 100%);
  }
  .hero-content {
    position: relative; z-index: 2;
    text-align: center; color: #fff;
    padding: 0 1rem;
    width: 100%;
    max-width: 900px;
    animation: fadeUp 1s var(--ease-out-expo) both;
  }
  .hero-eyebrow {
    font-family: var(--font-body);
    font-size: clamp(0.7rem, 2vw, 0.85rem);
    font-weight: 500;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--gold-light);
    margin-bottom: 1rem;
    animation: fadeUp 1s var(--ease-out-expo) 0.15s both;
  }
  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 7vw, 5.5rem);
    font-weight: 300;
    line-height: 1.08;
    letter-spacing: -0.01em;
    margin-bottom: 1.5rem;
    animation: fadeUp 1s var(--ease-out-expo) 0.3s both;
  }
  .hero-title span { color: var(--gold-light); font-style: italic; }

  /* ── Booking Form ── */
  .booking-form-wrap {
    background: rgba(255,255,255,0.12);
    backdrop-filter: blur(18px) saturate(160%);
    border: 1px solid rgba(255,255,255,0.25);
    border-radius: 20px;
    padding: clamp(1.2rem, 4vw, 2rem) clamp(1rem, 4vw, 2.5rem);
    max-width: 720px;
    margin: 0 auto;
    animation: fadeUp 1s var(--ease-out-expo) 0.5s both;
  }
  .booking-label {
    font-family: var(--font-body);
    font-size: clamp(0.65rem, 2vw, 0.78rem);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.7);
    margin-top: 0.4rem;
    display: block;
  }
  .booking-fields {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    align-items: start;
  }
  @media (max-width: 640px) {
    .booking-fields { grid-template-columns: 1fr; }
  }
  .booking-input {
    width: 100%;
    background: rgba(255,255,255,0.15);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 10px;
    padding: 0.75rem 1rem;
    font-size: 0.95rem;
    font-family: var(--font-body);
    color: #fff;
    outline: none;
    transition: border-color 0.25s, background 0.25s;
    -webkit-appearance: none;
  }
  .booking-input:focus {
    border-color: var(--gold-light);
    background: rgba(255,255,255,0.22);
  }
  .booking-input::placeholder { color: rgba(255,255,255,0.55); }
  .booking-input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(1) opacity(0.6); cursor: pointer; }
  .booking-submit-wrap { grid-column: 1 / -1; text-align: center; margin-top: 0.5rem; }
  .btn-gold {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: linear-gradient(135deg, var(--gold) 0%, var(--gold-dark) 100%);
    color: #fff;
    border: none;
    border-radius: 50px;
    padding: 0.85rem 2.5rem;
    font-family: var(--font-body);
    font-size: 0.9rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    cursor: pointer;
    transition: transform 0.2s var(--ease-spring), box-shadow 0.2s;
    animation: pulse 2.5s ease-in-out 2s infinite;
  }
  .btn-gold:hover { transform: scale(1.06) translateY(-2px); box-shadow: 0 8px 32px rgba(201,169,110,0.45); animation: none; }
  .btn-gold:active { transform: scale(0.98); }

  /* ── Scroll-reveal ── */
  .reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.75s var(--ease-out-expo), transform 0.75s var(--ease-out-expo);
  }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .reveal-left {
    opacity: 0; transform: translateX(-50px);
    transition: opacity 0.75s var(--ease-out-expo), transform 0.75s var(--ease-out-expo);
  }
  .reveal-left.visible { opacity: 1; transform: translateX(0); }
  .reveal-right {
    opacity: 0; transform: translateX(50px);
    transition: opacity 0.75s var(--ease-out-expo), transform 0.75s var(--ease-out-expo);
  }
  .reveal-right.visible { opacity: 1; transform: translateX(0); }

  /* ── About ── */
  .about-section {
    padding: clamp(3rem, 8vw, 6rem) 1.5rem;
    text-align: center;
    background: var(--cream);
  }
  .section-tag {
    display: inline-block;
    font-family: var(--font-body);
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: var(--gold-dark);
    border: 1px solid var(--gold);
    border-radius: 50px;
    padding: 0.3rem 1rem;
    margin-bottom: 1.2rem;
  }
  .section-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 300;
    line-height: 1.15;
    margin-bottom: 1.5rem;
    color: var(--ink);
  }
  .gold-line {
    width: 80px; height: 2px;
    background: linear-gradient(90deg, var(--gold), var(--gold-light));
    margin: 0 auto 1.5rem;
    border-radius: 2px;
    animation: lineGrow 0.8s var(--ease-out-expo) both;
  }
  .about-body {
    max-width: 720px;
    margin: 0 auto;
    font-size: clamp(0.95rem, 2vw, 1.1rem);
    line-height: 1.85;
    color: var(--muted);
  }

  /* ── Full-width image strip ── */
  .strip-img-wrap {
    overflow: hidden;
    max-height: 520px;
  }
  .strip-img-wrap img {
    width: 100%;
    height: 520px;
    object-fit: cover;
    transition: transform 0.8s var(--ease-out-expo);
    display: block;
  }
  .strip-img-wrap:hover img { transform: scale(1.04); }

  /* ── Feature Blocks ── */
  .feature-section { background: var(--section-bg); padding: clamp(3rem, 6vw, 5rem) clamp(1rem, 5vw, 4rem); }
  .feature-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(1.5rem, 4vw, 3rem);
    align-items: center;
    max-width: 1200px;
    margin: 0 auto 4rem;
    padding-bottom: 4rem;
    border-bottom: 1px solid rgba(201,169,110,0.2);
  }
  .feature-block:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
  @media (max-width: 768px) {
    .feature-block { grid-template-columns: 1fr; }
    .feature-block .order-mob-1 { order: -1; }
  }
  .feature-img-wrap {
    overflow: hidden;
    border-radius: 16px;
    aspect-ratio: 4/3;
  }
  .feature-img-wrap img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 0.7s var(--ease-out-expo);
  }
  .feature-img-wrap:hover img { transform: scale(1.06); }
  .feature-text { padding: clamp(0rem, 2vw, 1.5rem); }
  .feature-number {
    font-family: var(--font-display);
    font-size: 5rem;
    font-weight: 700;
    color: rgba(201,169,110,0.12);
    line-height: 1;
    margin-bottom: -1.5rem;
    display: block;
  }
  .feature-title {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 3.5vw, 2.5rem);
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--ink);
    line-height: 1.2;
  }
  .feature-body {
    font-size: clamp(0.88rem, 1.8vw, 1rem);
    line-height: 1.85;
    color: var(--muted);
  }

  /* ── Packages ── */
  .packages-section {
    padding: clamp(3rem, 8vw, 6rem) clamp(1rem, 5vw, 3rem);
    background: var(--cream);
  }
  .packages-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: 1.75rem;
    max-width: 1200px;
    margin: 2.5rem auto 0;
  }
  .pkg-card {
    background: var(--card-bg);
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid rgba(201,169,110,0.15);
    transition: transform 0.35s var(--ease-spring), box-shadow 0.35s;
    display: flex;
    flex-direction: column;
    cursor: pointer;
  }
  .pkg-card:hover {
    transform: translateY(-10px) scale(1.015);
    box-shadow: 0 24px 64px rgba(201,169,110,0.2);
    border-color: var(--gold);
  }
  .pkg-img-wrap { overflow: hidden; aspect-ratio: 4/3; }
  .pkg-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease-out-expo); }
  .pkg-card:hover .pkg-img-wrap img { transform: scale(1.08); }
  .pkg-body {
    padding: 1.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .pkg-name {
    font-family: var(--font-display);
    font-size: 1.4rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--ink);
  }
  .pkg-desc { font-size: 0.9rem; color: var(--muted); line-height: 1.7; flex: 1; }
  .pkg-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(201,169,110,0.15);
  }
  .pkg-price {
    font-family: var(--font-display);
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--gold-dark);
  }
  .btn-outline-gold {
    background: transparent;
    border: 1.5px solid var(--gold);
    border-radius: 50px;
    padding: 0.45rem 1.2rem;
    font-family: var(--font-body);
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--gold-dark);
    cursor: pointer;
    transition: background 0.2s, color 0.2s, transform 0.2s var(--ease-spring);
  }
  .btn-outline-gold:hover { background: var(--gold); color: #fff; transform: scale(1.04); }

  /* ── Divider ── */
  .gold-divider {
    display: flex; align-items: center; gap: 1rem;
    max-width: 200px; margin: 0 auto 1rem;
  }
  .gold-divider span { flex: 1; height: 1px; background: var(--gold); opacity: 0.5; }
  .gold-divider i { color: var(--gold); font-size: 1rem; }

  /* ── Responsive ── */
  @media (max-width: 480px) {
    .hero-title { font-size: 2rem; }
    .booking-form-wrap { padding: 1rem; }
    .feature-number { font-size: 3rem; }
  }
`;

/* ─── Scroll Reveal Hook ─── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─── HOME ─── */
function Home() {
  const navigate = useNavigate();
  const navigate2 = useNavigate();

  const [checkIn, setCheckIn]   = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests]     = useState("");

  // Inject global styles once
  useEffect(() => {
    const id = "mhh-styles";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id; s.textContent = globalStyles;
      document.head.appendChild(s);
    }
  }, []);

  useScrollReveal();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut) { toast.error("Please select both Check-In and Check-Out dates!"); return; }
    if (new Date(checkOut) <= new Date(checkIn)) { toast.warning("Check-Out date must be after Check-In date!"); return; }
    if (!guests || guests <= 0) { toast.error("Please enter the number of guests!"); return; }
    toast.success("Checking room availability...");
    setTimeout(() => navigate("/rooms"), 1200);
  };

  const handlePackages = (e) => {
    e.preventDefault();
    navigate2("/");
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <img
          src="/home/photo-1494256997604-768d1f608cac (1).avif"
          alt="Hotel"
          className="hero-img"
        />
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="hero-eyebrow">Luxury Mountain Escape</p>
          <h1 className="hero-title">
            Welcome to <span>Mountain Haven</span> Hotel
          </h1>

          {/* Booking Form */}
          <form onSubmit={handleSearch} className="booking-form-wrap">
            <p style={{
              fontFamily: "var(--font-body)", fontSize: "0.78rem", letterSpacing: "0.3em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.65)", marginBottom: "1.2rem"
            }}>Check Room Availability</p>

            <div className="booking-fields">
              <div>
                <input
                  type="date"
                  className="booking-input"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
                <span className="booking-label">Check In</span>
              </div>
              <div>
                <input
                  type="date"
                  className="booking-input"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
                <span className="booking-label">Check Out</span>
              </div>
              <div>
                <input
                  type="number"
                  className="booking-input"
                  placeholder="Guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                />
                <span className="booking-label">Guests</span>
              </div>
              <div className="booking-submit-wrap">
                <button type="submit" className="btn-gold">
                  Check Availability →
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <ToastContainer position="top-center" autoClose={2000} />

      {/* ── ABOUT ── */}
      <section className="about-section">
        <div className="reveal">
          <span className="section-tag">Our Story</span>
          <h2 className="section-title">About Us</h2>
          <div className="gold-line" />
          <p className="about-body">
            Bellevue Hotel offers a premium experience with breathtaking views,
            sophisticated rooms, and personalized services. Each room is designed
            to provide a sense of calm and luxury, making it your perfect home away
            from home. From fine dining to spa indulgence, every moment here is
            crafted for your satisfaction.
          </p>
        </div>
      </section>

      {/* ── STRIP IMAGE ── */}
      <div className="strip-img-wrap reveal">
        <img src="/home/pexels-pixabay-261102.jpg" alt="Paradise" />
      </div>

      {/* ── FEATURE BLOCKS ── */}
      <section className="feature-section">

        {/* Block 1 – 5 Star Hospitality */}
        <div className="feature-block">
          <div className="feature-img-wrap reveal-left">
            <img src="/home/hotel-del-coronado-views-suite-K1TOS1-K1TOJ1-1600x900-1 (1).jpg" alt="Hospitality" />
          </div>
          <div className="feature-text reveal-right">
            <span className="feature-number">01</span>
            <h3 className="feature-title">5 Star Hospitality</h3>
            <p className="feature-body">
              At our hotel, hospitality is more than a service—it's a promise.
              From the moment you arrive, we strive to make you feel at home with
              a warm welcome, personalized attention, and a commitment to your
              comfort. Our dedicated staff ensures every detail is taken care of,
              whether you're here for business or leisure. With elegant
              accommodations, modern amenities, and a focus on exceptional
              service, we aim to create a relaxing and memorable experience for
              every guest. Your satisfaction is our priority, and your smile is
              our greatest reward.
            </p>
          </div>
        </div>

        {/* Block 2 – Transportation */}
        <div className="feature-block">
          <div className="feature-text reveal-left">
            <span className="feature-number">02</span>
            <h3 className="feature-title">Transportation Included</h3>
            <p className="feature-body">
              Our transportation service is built on the principles of reliability,
              comfort, and genuine hospitality. We understand that every journey
              matters—whether it's a daily commute, a business trip, or a vacation
              ride. That's why we go the extra mile to ensure each passenger enjoys
              a smooth, stress-free experience. From well-maintained vehicles to
              friendly, professional drivers, we aim to make your travel not just
              efficient, but enjoyable.
            </p>
          </div>
          <div className="feature-img-wrap order-mob-1 reveal-right">
            <img src="/home/transfer-1 (1).jpg" alt="Transportation" />
          </div>
        </div>

        {/* Block 3 – Conference Centre */}
        <div className="feature-block">
          <div className="feature-img-wrap reveal-left">
            <img src="/home/empty-convention-center-hall-7989328 (1).webp" alt="Conference Centre" />
          </div>
          <div className="feature-text reveal-right">
            <span className="feature-number">03</span>
            <h3 className="feature-title">Conference Centre</h3>
            <p className="feature-body">
              Our conference center offers seamless transportation solutions to
              ensure every guest arrives on time and without stress. We provide
              shuttle services to and from major airports, hotels, and local transit
              hubs, making travel simple for both local and international attendees.
              With scheduled pickups, dedicated drop-off points, and real-time
              coordination, our transportation support helps streamline event
              logistics and enhance the overall experience.
            </p>
          </div>
        </div>

      </section>

      {/* ── PACKAGES ── */}
      <section className="packages-section">
        <div className="reveal" style={{ textAlign: "center" }}>
          <span className="section-tag">Exclusive Offers</span>
          <h2 className="section-title">Our Packages</h2>
          <div className="gold-divider" aria-hidden="true">
            <span /><span style={{ fontSize: "1rem", color: "var(--gold)" }}>✦</span><span />
          </div>
          <p style={{ maxWidth: "620px", margin: "0 auto 0.5rem", fontSize: "0.97rem", color: "var(--muted)", lineHeight: 1.8 }}>
            Explore our exclusive packages designed to enhance your stay and provide
            exceptional value. Whether you're here for business or leisure, we have
            the perfect package for you.
          </p>
        </div>

        <div className="packages-grid">
          {packages.map((pkg, i) => (
            <div
              className="pkg-card reveal"
              key={pkg.id}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="pkg-img-wrap">
                <img src={pkg.image} alt={pkg.name} />
              </div>
              <div className="pkg-body">
                <h4 className="pkg-name">{pkg.name}</h4>
                <p className="pkg-desc">{pkg.description}</p>
                <div className="pkg-footer">
                  <span className="pkg-price">${pkg.price}</span>
                  <button className="btn-outline-gold" onClick={handlePackages}>
                    More Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;