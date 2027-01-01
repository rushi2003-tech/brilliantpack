
import { useState } from 'react';
import './App.css';

function Logo() {
  return (
    <a href="#home" className="logo">
      <div className="brand-symbol">
        <span>B</span>
        <i></i>
      </div>
      <div className="brand-name">
        <div>
          <span>Brilliant</span><strong>Pack</strong>
        </div>
        <small>PACKAGING DESIGN & PRINT SOLUTIONS</small>
      </div>
    </a>
  );
}

const services = [
  'Pouch Design',
  'Flexible Packaging Design',
  'Food Packaging Design',
  'Label Design',
  'Stand-up Pouch Design',
  'Product Packaging Design'
];

const categories = [
  'All',
  'Food Packaging',
  'Product Packaging',
  'Flexible Packaging',
  'Pouch Design'
];

const projects = [
  {
    id: 1,
    title: 'Royal Masala Packaging',
    category: 'Food Packaging',
    image: '/images/masala-pouch.jpg'
  },
  {
    id: 2,
    title: 'Premium Tea Packaging',
    category: 'Food Packaging',
    image: '/images/premium-tea-pouch.jpg'
  },
  {
    id: 3,
    title: 'Whey Protein Packaging',
    category: 'Product Packaging',
    image: '/images/whey-protein-jar.jpg'
  },
  {
    id: 4,
    title: 'Crispy Chips Packaging',
    category: 'Flexible Packaging',
    image: '/images/crispy-chips-pouch.jpg'
  }
];

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <Logo />

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Get Quote ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">✦ CREATIVE PACKAGING STUDIO</p>

          <h1>
            We Design
            <br />
            Packaging That
            <br />
            <span>Creates Impact.</span>
          </h1>

          <p className="hero-text">
            Creative packaging. Powerful identity.
            We transform ordinary products into
            extraordinary brand experiences with
            professional packaging design.
          </p>

          <div className="hero-buttons">
            <a href="#portfolio" className="main-btn">
              Explore Our Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Let's Talk
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Creative</h3>
              <p>Design Approach</p>
            </div>

            <div>
              <h3>Unique</h3>
              <p>Brand Identity</p>
            </div>

            <div>
              <h3>Premium</h3>
              <p>Packaging Design</p>
            </div>
          </div>
        </div>

        {/* MULTIPLE POUCHES HERO IMAGE */}
        <div className="hero-image">
          <div className="image-glow"></div>

          <img
            src="/images/brilliantpack-multiple-pouches-hero.png"
            alt="Multiple BrilliantPack packaging designs"
            onError={(e) => {
              e.currentTarget.src = '/images/masala-pouch.jpg';
            }}
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <p className="tagline">✦ WHO WE ARE</p>

        <h2>
          Design Beyond
          <span> Packaging.</span>
        </h2>

        <p className="about-text">
          We create professional packaging designs
          for different products and brands. Our focus
          is on creative designs that help products
          stand out and build a strong brand identity.
        </p>

        <div className="about-founder">
          <div className="founder-line"></div>
          <div>
            <h3>Abhishek Jagdale</h3>
            <p>Founder & Packaging Designer</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services section" id="services">
        <p className="tagline">✦ WHAT WE CREATE</p>

        <h2>
          Our Creative
          <span> Services.</span>
        </h2>

        <p className="section-description">
          Complete packaging design solutions for your brand.
        </p>

        <div className="service-grid">
          {services.map((service, index) => (
            <div className="service-card" key={service}>
              <div className="service-top">
                <span>0{index + 1}</span>
                <span className="service-arrow">↗</span>
              </div>

              <h3>{service}</h3>

              <p>
                Professional and creative packaging
                design solutions made to give your
                product a unique identity.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio section" id="portfolio">
        <p className="tagline">✦ OUR CREATIVE WORK</p>

        <h2>
          Designs That
          <span> Speak.</span>
        </h2>

        <p className="section-description">
          Explore our creative packaging design concepts.
        </p>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? 'filter-btn active'
                  : 'filter-btn'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div
              className="portfolio-card"
              key={project.id}
              onClick={() => setSelectedProject(project)}
            >
              <div className="portfolio-image">
                <img
                  src={project.image}
                  alt={project.title}
                />
                <span className="view-project">
                  View Project ↗
                </span>
              </div>

              <div className="portfolio-info">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECT PREVIEW */}
      {selectedProject && (
        <div
          className="preview-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="preview-box"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="preview-close"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
            />

            <div className="preview-info">
              <p>{selectedProject.category}</p>
              <h2>{selectedProject.title}</h2>
            </div>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <p className="tagline">✦ LET'S CREATE SOMETHING</p>

        <h2>
          Have a Project?
          <br />
          <span>Let's Make It Happen.</span>
        </h2>

        <p>
          Let's create packaging that makes your brand stand out.
        </p>

        <a
          href="https://wa.me/91779601372"
          target="_blank"
          rel="noreferrer"
          className="main-btn"
        >
          Chat on WhatsApp ↗
        </a>

        <div className="contact-details">
          <p>Phone: 7796010372</p>
          <p>Instagram: @_brilliantpack_</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <Logo />
        <p>Packaging Design & Print Solutions</p>
        <p>Designed by Abhishek Jagdale</p>

        <div className="footer-line"></div>

        <p>© 2027 BrilliantPack. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
