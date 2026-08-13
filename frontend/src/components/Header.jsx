import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { companyInfo } from '../data/mock';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/services', label: 'Services' },
    { path: '/gfc-packers', label: 'GFC Packers' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header-main">
      <div className="header-top">
        <div className="container-custom">
          <div className="header-top-content">
            <div className="header-contact-info">
              <a href={`tel:${companyInfo.phone}`} className="header-contact-item">
                <Phone size={16} />
                <span>{companyInfo.phone}</span>
              </a>
              <a href={`mailto:${companyInfo.email}`} className="header-contact-item">
                <Mail size={16} />
                <span>{companyInfo.email}</span>
              </a>
            </div>
            <div className="header-established">
              <span>{companyInfo.established}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="header-nav">
        <div className="container-custom">
          <div className="header-nav-content">
            <Link to="/" className="logo">
              <div className="logo-text">
                <span className="logo-name">Green Freight Carrier</span>
                <span className="logo-tagline">Trusted Logistics Partner</span>
              </div>
            </Link>

            <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <button
              className="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
