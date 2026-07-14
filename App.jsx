import React from "react";
import "./App.css";

function App() {
  // Direktorlar ma'lumotlari array (massiv) ko'rinishida
  const directors = [
    {
      id: 1,
      name: "Nikita Marks",
      role: "Founder & CEO",
      image: "Oval(2).svg",
    },
    {
      id: 2,
      name: "Cristian Duncan",
      role: "Co-Founder & COO",
      image: "Oval(1).svg",
    },
    {
      id: 3,
      name: "Cruz Hamer",
      role: "Co-Founder & CTO",
      image: "Oval.svg",
    },
  ];

  return (
    <div className="app-container">
      {/* Header Bo'limi */}
      <header className="header">
        <div className="logo">myteam</div>
        <nav className="nav">
          <a href="#home">home</a>
          <a href="#about" className="active">
            about
          </a>
        </nav>
        <button className="contact-btn">contact us</button>
      </header>

      {/* About Bo'limi */}
      <section className="about-section">
        <h1>About</h1>
        <p>
          We help companies build dynamic teams made up of top global talent.
          Using our network of passionate professionals we drive innovation and
          deliver incredible outcomes. Talented, diverse teams shape the best
          products and experiences. We'll bring those teams to you.
        </p>
      </section>

      {/* Directors Bo'limi - Array yordamida dinamik chiqarilgan qismi */}
      <section className="directors-section">
        <h2>Meet the directors</h2>
        <div className="directors-grid">
          {directors.map((director) => (
            <div className="director-card" key={director.id}>
              <img src={director.image} alt={director.name} />
              <h3>{director.name}</h3>
              <p>{director.role}</p>
              <button className="toggle-btn">+</button>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Bo'limi */}
      <section className="clients-section">
        <h2>Some of our clients</h2>
        <div className="clients-logos">
          <span className="client-logo verge">THE VERGE</span>
          <span className="client-logo jakarta">The Jakarta Post</span>
          <span className="client-logo guardian">The Guardian</span>
          <span className="client-logo techradar">techradar</span>
          <span className="client-logo gadgets">GADGETS NOW</span>
        </div>
      </section>

      {/* CTA Bo'limi */}
      <section className="cta-section">
        <h2>Ready to get started?</h2>
        <button className="contact-btn dark">contact us</button>
      </section>

      {/* Footer Bo'limi */}
      <footer className="footer">
        <div className="footer-left">
          <div className="logo">myteam</div>
          <div className="footer-links">
            <a href="#home">home</a>
            <a href="#about">about</a>
          </div>
        </div>
        <div className="footer-social">
          <a href="#facebook">
            <i className="fab fa-facebook-square"></i>
          </a>
          <a href="#pinterest">
            <i className="fab fa-pinterest"></i>
          </a>
          <a href="#twitter">
            <i className="fab fa-twitter"></i>
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
