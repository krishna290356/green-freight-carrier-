import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { companyInfo, routes } from '../data/mock';
import { trackPhoneClick } from '../utils/analytics';

export const Footer = () => {
  const handlePhoneClick = () => {
    trackPhoneClick('footer', companyInfo.phone);
  };

  return (
    <footer className="footer">
      <div className="container-custom">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Green Freight Carrier</h3>
            <p className="footer-description">
              Trusted logistics and transportation services in Yeshwantpur, Bangalore since 1996. 
              Professional moving and freight services across India.
            </p>
            <div className="footer-social">
              <a 
                href={companyInfo.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gfc-packers">GFC Packers & Movers</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Our Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">House Shifting Bangalore</Link></li>
              <li><Link to="/services">Office Shifting</Link></li>
              <li><Link to="/services">Vehicle Transport</Link></li>
              <li><Link to="/services">Truck Rental Bangalore</Link></li>
              <li><Link to="/services">Pan India Transportation</Link></li>
              <li><Link to="/services">Commercial Goods Transport</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contact Info</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <Phone size={18} />
                <a href={`tel:${companyInfo.phone}`} onClick={handlePhoneClick}>{companyInfo.phone}</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={18} />
                <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={18} />
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-routes">
          <h4 className="footer-routes-title">Popular Routes</h4>
          <div className="footer-routes-list">
            {routes.map((route, index) => (
              <span key={index} className="footer-route">
                {route}
              </span>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Green Freight Carrier. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
