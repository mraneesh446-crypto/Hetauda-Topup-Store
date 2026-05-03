import React, { useState } from 'react';
import { ShoppingBag, Zap, ShieldCheck, Clock, ArrowRight, Instagram, Facebook, Twitter, X } from 'lucide-react';
import './index.css';

function App() {
  const [selectedGame, setSelectedGame] = useState(null);

  const games = [
    { 
      title: 'Free Fire', tag: 'Mobile', img: '/ff.jpg',
      packages: [
        { name: '💎 115', price: 'Rs. 100' },
        { name: '💎 240', price: 'Rs. 200' },
        { name: '💎 355', price: 'Rs. 300' },
        { name: '💎 480', price: 'Rs. 400' },
        { name: '💎 610', price: 'Rs. 500' },
        { name: '💎 850', price: 'Rs. 700' },
        { name: '💎 1090', price: 'Rs. 900' },
        { name: '💎 1240', price: 'Rs. 1000' },
        { name: '💎 1850', price: 'Rs. 1500' },
        { name: '💎 2530', price: 'Rs. 2000' },
        { name: '💎 5060', price: 'Rs. 4000' }
      ],
      memberships: [
        { name: 'Weekly', price: 'Rs. 200', img: '/weekly.webp' },
        { name: 'Level Up', price: 'Rs. 550', img: '/lvlup.webp' },
        { name: 'Monthly', price: 'Rs. 1000', img: '/monthly.webp' }
      ],
      bgImg: '/ffbg.jpg'
    },
    { 
      title: 'PUBG Mobile', tag: 'Mobile', img: '/pubg_new.png',
      packages: [
        { name: '💵 60 UC', price: 'Rs. 150' },
        { name: '💵 325 UC', price: 'Rs. 750' },
        { name: '💵 660 UC', price: 'Rs. 1500' },
        { name: '💵 1800 UC', price: 'Rs. 3800' },
        { name: '💵 3850 UC', price: 'Rs. 7500' }
      ],
      bgImg: '/pubguc.jpeg'
    },
    { 
      title: 'Mobile Legends', tag: 'MOBA', img: '/mlbb.jpg',
      packages: [
        { name: '💎 86 Diamonds', price: 'Rs. 200' },
        { name: '💎 257 Diamonds', price: 'Rs. 500' },
        { name: '💎 706 Diamonds', price: 'Rs. 1200' },
        { name: '💎 2195 Diamonds', price: 'Rs. 3500' },
        { name: '💎 3688 Diamonds', price: 'Rs. 5500' }
      ],
      bgImg: '/mlbbdiamonds.jpeg'
    },
    { 
      title: 'Clash of Clans', tag: 'Strategy', img: '/coco.png',
      packages: [
        { name: '💎 80 Gems', price: 'Rs. 150' },
        { name: '💎 500 Gems', price: 'Rs. 700' },
        { name: '💎 1200 Gems', price: 'Rs. 1500' },
        { name: '💎 2500 Gems', price: 'Rs. 3000' },
        { name: '💎 6500 Gems', price: 'Rs. 7000' }
      ],
      bgImg: '/cocgp.png'
    },
  ];

  return (
    <>
      <div className="container">
        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-logo">
            <h1>HetaudaStore</h1>
          </div>
          <div className="nav-links">
            <a href="#games">Games</a>
            <a href="#vouchers">Vouchers</a>
            <a href="#about">About</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <h2>Instant & Secure<br/>Game Top-Ups.</h2>
            <p>
              Hetauda Topup Store is your trusted gaming partner. Recharge diamonds, UC, gems, and other in-game currencies quickly and without hassle.
            </p>
            <button className="btn-primary" onClick={() => document.getElementById('games').scrollIntoView({ behavior: 'smooth' })}>
              Start Top-Up
            </button>

            <div className="hero-stats">
              <div className="stat-item">
                <h4>50k+</h4>
                <p>Happy Gamers</p>
              </div>
              <div className="stat-item">
                <h4>100%</h4>
                <p>Safe & Secure</p>
              </div>
              <div className="stat-item">
                <h4>24/7</h4>
                <p>Support</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/hero.png" alt="Hero Character" className="hero-graphic" />
          </div>
        </section>

        {/* Features Box */}
        <section className="features glass-panel">
          <div className="feature-card">
            <div className="feature-icon"><Zap size={32} /></div>
            <h3>Fast Delivery</h3>
            <p>Your top-ups are credited instantly, so you can enjoy your gaming experience without delays.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><ShieldCheck size={32} /></div>
            <h3>Trusted Service</h3>
            <p>100% official and safe top-ups. We prioritize customer satisfaction above everything.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Clock size={32} /></div>
            <h3>Always Available</h3>
            <p>Round the clock service ensuring you never get stuck mid-game without access to top-ups.</p>
          </div>
        </section>

        {/* Games Grid */}
        <section id="games" className="games-section">
          <div className="section-header">
            <h2>Popular Top-Ups</h2>
            <p>Select your favorite game and top up instantly with our secure payment partners.</p>
          </div>
          <div className="games-grid">
            {games.map((game, idx) => (
              <div key={idx} className="game-card" onClick={() => setSelectedGame(game)}>
                <img src={game.img} alt={game.title} className="game-image" />
                <div className="game-overlay">
                  <span className="game-tag">{game.tag}</span>
                  <h3 className="game-title">{game.title}</h3>
                  <div className="game-action">
                    Top Up <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Vouchers and Gift Cards */}
        <section id="vouchers" className="cta-section">
          <div className="cta-box">
            <h2>Official Game Vouchers</h2>
            <p>Not just direct top-ups! We also sell official gift cards that you can easily redeem inside your favorite games for premium items.</p>
            <button className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <ShoppingBag size={20} /> Browse Gift Cards
            </button>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer id="about">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h2>HetaudaStore</h2>
              <p>Your ultimate destination for lightning-fast and absolutely reliable gaming top-ups and official gift cards.</p>
              <div className="social-links">
                <a href="#"><Facebook size={20} /></a>
                <a href="#"><Instagram size={20} /></a>
                <a href="#"><Twitter size={20} /></a>
              </div>
            </div>
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#games">All Games</a></li>
                <li><a href="#vouchers">Gift Cards</a></li>
                <li><a href="#">Support</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Popular</h4>
              <ul>
                <li><a href="#">Free Fire Diamonds</a></li>
                <li><a href="#">PUBG Mobile UC</a></li>
                <li><a href="#">Mobile Legends Diamonds</a></li>
                <li><a href="#">Clash of Clans Gems</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Hetauda Topup Store. All rights reserved.
          </div>
        </div>
      </footer>
      
      {/* Top-up Modal */}
      {selectedGame && (
        <div className="modal-overlay" onClick={() => setSelectedGame(null)}>
          <div className="modal-content glass-panel" style={{ overflow: 'hidden', zIndex: 1 }} onClick={e => e.stopPropagation()}>
            {selectedGame.bgImg && (
              <div 
                className="modal-bg" 
                style={{ backgroundImage: `url(${selectedGame.bgImg})` }}
              ></div>
            )}
            <div className="modal-scroll-content" style={{ maxHeight: 'calc(90vh - 80px)', overflowY: 'auto' }}>
            <div className="modal-header">
              <h2>{selectedGame.title} Top-Up</h2>
              <button className="close-btn" onClick={() => setSelectedGame(null)}>
                <X size={24} />
              </button>
            </div>
            {selectedGame.packages ? (
              <>
                <h3 className="section-subtitle">Diamond Top-Up</h3>
                <div className="packages-grid">
                  {selectedGame.packages.map((pkg, idx) => (
                    <div key={'pkg-'+idx} className="package-card">
                       <h4 className="package-name">{pkg.name}</h4>
                       <div className="package-price">{pkg.price}</div>
                       <button className="btn-primary package-btn">Buy Now</button>
                    </div>
                  ))}
                </div>

                {selectedGame.memberships && (
                  <>
                    <h3 className="section-subtitle" style={{ marginTop: '40px' }}>Memberships & Level Up</h3>
                    <div className="packages-grid">
                      {selectedGame.memberships.map((mem, idx) => (
                        <div key={'mem-'+idx} className="package-card membership-card">
                           <img src={mem.img} alt={mem.name} className="package-image" />
                           <h4 className="package-name">{mem.name}</h4>
                           <div className="package-price">{mem.price}</div>
                           <button className="btn-primary package-btn">Buy Now</button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>Top-up packages for {selectedGame.title} are coming soon!</p>
            )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
