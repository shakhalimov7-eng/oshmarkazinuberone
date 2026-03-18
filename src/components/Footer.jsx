import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <Link to="/" className="footer-logo">
            <span className="logo-text">Besh<span className="logo-accent">Qozon</span></span>
          </Link>
          <p className="footer-desc">
            Haqiqiy o'zbek oshini biz bilan tatib ko'ring. An'anaviy tam, zamonaviy xizmat.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>
        
        <div className="footer-col">
          <h3 className="footer-title">Tezkor havolalar</h3>
          <ul className="footer-links">
            <li><Link to="/about">Biz haqimizda</Link></li>
            <li><Link to="/menu">Menyu</Link></li>
            <li><Link to="/gallery">Galereya</Link></li>
            <li><Link to="/blog">Blog</Link></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3 className="footer-title">Bog'lanish</h3>
          <ul className="footer-contact">
            <li><MapPin size={18} /> Amir Temur ko'chasi 1-uy</li>
            <li><Phone size={18} /> +998 90 123 45 67</li>
            <li><Mail size={18} /> info@beshqozon.uz</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Besh Qozon. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
};

export default Footer;
