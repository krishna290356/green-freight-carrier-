import React, { useState } from 'react';
import { SEOHelmet } from '../components/SEOHelmet';
import { subCompany, gfcPackersFounder, gfcCertificates } from '../data/mock';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { Package, Shield, Truck, Clock, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const GFCPackersPage = () => {
  const [currentCertificate, setCurrentCertificate] = useState(0);

  const nextCertificate = () => {
    setCurrentCertificate((prev) => (prev + 1) % gfcCertificates.length);
  };

  const prevCertificate = () => {
    setCurrentCertificate((prev) => (prev - 1 + gfcCertificates.length) % gfcCertificates.length);
  };

  const packingServices = [
    {
      icon: Package,
      title: "Professional Packing",
      description: "High-quality packing materials including bubble wrap, corrugated boxes, and cartons for complete protection"
    },
    {
      icon: Shield,
      title: "Safe Handling",
      description: "Expert handling of fragile items, electronics, furniture, and valuable belongings with utmost care"
    },
    {
      icon: Truck,
      title: "Door-to-Door Service",
      description: "Complete packing and moving service from your doorstep to the destination with full responsibility"
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Committed to on-time delivery with real-time tracking and regular updates throughout the journey"
    }
  ];

  return (
    <>
      <SEOHelmet
        title="Packers and Movers in Bangalore | GFC Packers"
        description="Best Packers and Movers in Bangalore. Professional packing, house shifting & relocation services since 1996. Safe & affordable. Call +91 93535 99399"
        keywords="packers and movers in bangalore, packers movers bangalore, house shifting bangalore, professional packing services, relocation bangalore"
        canonical="https://www.greenfreightcarrier.com/gfc-packers"
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Packers and Movers in Bangalore</h1>
          <p className="page-subtitle">Professional Packing and Moving Specialists Since 1996</p>
        </div>
      </div>

      {/* Founder Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="founder-section">
            <div className="founder-image">
              <img src={gfcPackersFounder.photo} alt={gfcPackersFounder.name} />
            </div>
            <div className="founder-content">
              <h2 className="founder-name">{gfcPackersFounder.name}</h2>
              <p className="founder-title">{gfcPackersFounder.title}</p>
              <p className="founder-bio">{gfcPackersFounder.bio}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="gfc-intro">
            <div className="gfc-intro-text">
              <h2 className="content-title">Best Packers and Movers in Bangalore</h2>
              <p className="content-paragraph">
                Looking for reliable packers and movers in Bangalore? GFC Packers is a specialized division of Green Freight Carrier, offering premium packing and moving services since 1996. {subCompany.description}
              </p>
              <p className="content-paragraph">
                We understand that proper packing is the foundation 
                of a successful move, which is why we use only the best quality materials and employ trained professionals 
                who handle your belongings as if they were their own.
              </p>
              <p className="content-paragraph">
                Whether you're moving a 1BHK apartment or a large 4BHK villa, our team comes equipped with all necessary 
                packing supplies and tools to ensure every item is packed securely and transported safely to your new location.
              </p>
              <div className="gfc-contact-info">
                <div className="gfc-contact-item">
                  <strong>Email:</strong>
                  <a href={`mailto:${subCompany.email}`}>{subCompany.email}</a>
                </div>
                <div className="gfc-contact-item">
                  <strong>Phone:</strong>
                  <a href={`tel:${subCompany.phone}`}>{subCompany.phone}</a>
                </div>
              </div>
            </div>
            <div className="gfc-intro-image">
              <img 
                src="https://images.unsplash.com/photo-1646642952717-732622257a4a?w=800" 
                alt="Packers and movers in Bangalore - professional packing services"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Our Packing Services</h2>
            <p className="section-description">
              Comprehensive packing solutions for all your moving needs
            </p>
          </div>
          <div className="services-grid">
            {packingServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="service-card">
                  <CardContent className="service-card-content">
                    <div className="service-icon">
                      <Icon size={32} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">What We Pack</h2>
            <p className="section-description">
              Expert packing for every type of item
            </p>
          </div>
          <div className="packing-items-grid">
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Furniture & Sofas</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Electronics & Appliances</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Glassware & Crockery</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Books & Documents</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Kitchen Items</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Clothes & Textiles</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Artwork & Antiques</span>
            </div>
            <div className="packing-item">
              <CheckCircle2 className="text-primary-green" size={24} />
              <span>Plants & Delicate Items</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">

      {/* Certificates Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Our Certifications</h2>
            <p className="section-description">
              Government registered and certified business
            </p>
          </div>
          <div className="certificates-slideshow">
            <button 
              onClick={prevCertificate} 
              className="certificate-nav-btn certificate-nav-prev"
              aria-label="Previous certificate"
            >
              <ChevronLeft size={32} />
            </button>
            
            <div className="certificate-display">
              <div className="certificate-type-badge">
                {gfcCertificates[currentCertificate].type}
              </div>
              <div className="certificate-image-container">
                <img 
                  src={gfcCertificates[currentCertificate].image} 
                  alt={gfcCertificates[currentCertificate].name}
                  className="certificate-image"
                />
              </div>
              <div className="certificate-info">
                <h3 className="certificate-name">{gfcCertificates[currentCertificate].name}</h3>
                <p className="certificate-description">{gfcCertificates[currentCertificate].description}</p>
              </div>
            </div>

            <button 
              onClick={nextCertificate} 
              className="certificate-nav-btn certificate-nav-next"
              aria-label="Next certificate"
            >
              <ChevronRight size={32} />
            </button>
          </div>
          
          <div className="certificate-indicators">
            {gfcCertificates.map((cert, index) => (
              <button
                key={cert.id}
                onClick={() => setCurrentCertificate(index)}
                className={`certificate-indicator ${index === currentCertificate ? 'active' : ''}`}
                aria-label={`View ${cert.name}`}
              >
                <span className="indicator-label">{cert.type === 'GST Certificate' ? 'GST' : 'Udyam'}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

            <h2 className="section-title">Packing Materials We Use</h2>
          </div>
          <div className="materials-grid">
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Bubble Wrap</h3>
                <p>Premium quality bubble wrap for fragile items and electronics</p>
              </CardContent>
            </Card>
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Corrugated Boxes</h3>
                <p>Strong, multi-layered boxes in various sizes for different items</p>
              </CardContent>
            </Card>
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Foam Sheets</h3>
                <p>High-density foam for extra cushioning and protection</p>
              </CardContent>
            </Card>
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Packing Paper</h3>
                <p>Clean packing paper for wrapping and filling empty spaces</p>
              </CardContent>
            </Card>
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Stretch Film</h3>
                <p>Industrial-grade stretch film for securing and protecting items</p>
              </CardContent>
            </Card>
            <Card className="material-card">
              <CardContent className="material-card-content">
                <h3>Wooden Crating</h3>
                <p>Custom wooden crates for heavy and valuable items requiring extra protection</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">Need Professional Packing Services?</h2>
            <p className="cta-text">
              Contact GFC Packers and Movers for safe, reliable, and affordable packing and moving solutions
            </p>
            <Button size="lg" className="btn-primary" asChild>
              <Link to="/contact">Get Quote Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default GFCPackersPage;
