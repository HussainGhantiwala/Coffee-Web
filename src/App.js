import React from "react";
import { motion } from "framer-motion";
import "./App.css";

export default function App() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  const quickLinks = [
    { label: "Home", href: "#hero" },
    { label: "Menu", href: "#menu" },
    { label: "Reels & Highlights", href: "#experience" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ];

  const sips = [
    {
      title: "Delicious Coffee",
      desc: "Freshly brewed coffee with a deep, rich flavor to kickstart your day.",
      img: "https://source.unsplash.com/400x300/?coffee"
    },
    {
      title: "Astonishing Tea",
      desc: "A comforting blend of tea leaves, milk, and aromatic spices.",
      img: "https://source.unsplash.com/400x300/?tea"
    },
    {
      title: "Kulhad Tea",
      desc: "Traditional Indian tea served in a mud cup, enhancing its rich taste.",
      img: "https://source.unsplash.com/400x300/?chai"
    },
  ];

  return (
    <div className="home">

      {/* HEADER */}
      <motion.header className="header"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="logo">De Globe Café</h1>
        <nav>
          <ul>
            {quickLinks.map((link, i) => (
              <li key={i}><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="btn" href="https://g.co/kgs/gg8B3fw">Visit us today</a>
      </motion.header>

      {/* HERO */}
      <section id="hero" className="hero">
        <motion.div className="hero-text" initial="hidden" whileInView="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          <h2>Handmade Coffee with Amazing Vibes</h2>
          <p>Handmade coffee, brewed with passion, creates an unmatched experience. Rich aromas, smooth flavors, and cozy vibes make every sip special.</p>
          <a href="#menu" className="btn">Explore Our Menu</a>
        </motion.div>
        <motion.img
          src="https://deglobecafe.in/wp-content/uploads/2025/03/Coff.png"
          alt="Coffee"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
      </section>

      {/* ABOUT */}
      <section id="about" className="about">
        <motion.div className="about-text" initial="hidden" whileInView="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          <h3>About Us</h3>
          <h2>Explore Tale of Resilience & Passion</h2>
          <p>De Globe Cafe was established in 2019, bringing a fresh, global experience to Hazratganj, Lucknow, replacing a Mughal-theme restaurant...</p>
          <a className="btn" href="#more">Learn More</a>
        </motion.div>
      </section>

      {/* OUR MOST LOVED SIPS */}
      <section className="sips">
        <h2>Our Most Loved Sips</h2>
        <p>Crafted with passion, enjoyed with love.</p>
        <div className="card-container">
          {sips.map((item, i) => (
            <motion.div key={i} className="card"
              initial="hidden" whileInView="visible" variants={fadeUp} transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MENU HIGHLIGHTS */}
      <section id="menu" className="menu-highlights">
        <motion.h2 initial="hidden" whileInView="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          Menu Highlights
        </motion.h2>
        <p>A taste of our most loved dishes and beverages.</p>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="experience">
        <h2>Experience De Globe Café in Action!</h2>
        <p>Get a taste of the De Globe Café experience through our trending reels!</p>
        {/* Placeholder for carousel */}
        <div className="reels-placeholder">[Reels Carousel Here]</div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="footer">
        <div className="footer-top">
          <div className="footer-about">
            <p>A place where every sip tells a story!</p>
            <p>From the streets of Hazratganj, we bring you handcrafted beverages and delicious treats that make every moment special.</p>
            <h4>Established in 2019 | Loved by Lucknowies</h4>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>{quickLinks.map((link, i) => (<li key={i}><a href={link.href}>{link.label}</a></li>))}</ul>
          </div>
          <div className="footer-branches">
            <h3>Our Branches</h3>
            <p><strong>Hazratganj Branch 1</strong><br />Maqbara Rd, Opposite LIC Office, Bank of Baroda, Hazratganj.</p>
            <p><strong>Hazratganj Branch 2</strong><br />Chitrhar Building, Behind Prince Market, Nawal Kishor Road, Hazratganj.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 All Rights Reserved to De Globe Café | “Crafted with love, brewed to perfection!” 🤍 Team BlackSheild (A Part Of NirvoTech)</p>
        </div>
      </footer>

    </div>
  );
}
