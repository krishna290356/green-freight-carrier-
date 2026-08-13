import React, { useState } from 'react';
import { SEOHelmet } from '../components/SEOHelmet';
import { companyInfo, founderInfo, greenFreightCertificates } from '../data/mock';
import { MapPin, Phone, Mail, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const AboutPage = () => {
  const [currentCertificate, setCurrentCertificate] = useState(0);

  const nextCertificate = () => {
    setCurrentCertificate((prev) => (prev + 1) % greenFreightCertificates.length);
  };

  const prevCertificate = () => {
    setCurrentCertificate((prev) => (prev - 1 + greenFreightCertificates.length) % greenFreightCertificates.length);
  };

  return (
    <>
      <SEOHelmet
        title="About Us - Green Freight Carrier | Trusted Logistics Services Since 1996"
        description="Learn about Green Freight Carrier - Leading logistics company in Yeshwantpur, Bangalore with 25+ years of experience in house shifting, office relocation, and transportation services."
        keywords="about green freight carrier, logistics company bangalore history, trusted movers, transportation services"
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">About Green Freight Carrier</h1>
          <p className="page-subtitle">Your Trusted Logistics Partner Since 1996</p>
        </div>
      </div>

      {/* Founder Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="founder-section">
            <div className="founder-image">
              <img src={founderInfo.photo} alt={founderInfo.name} />
            </div>
            <div className="founder-content">
              <h2 className="founder-name">{founderInfo.name}</h2>
              <p className="founder-title">{founderInfo.title}</p>
              <p className="founder-bio">{founderInfo.bio}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="about-content">
            <div className="about-text">
              <h2 className="content-title">Welcome to Green Freight Carrier</h2>
              <p className="content-paragraph">
                Green Freight Carrier has been a trusted name in the logistics and transportation industry since 1996. 
                Based in Yeshwantpur, Bangalore, we have grown to become one of the most reliable logistics companies 
                in Karnataka and across India.
              </p>
              <p className="content-paragraph">
                With over 25 years of experience, we specialize in providing comprehensive logistics solutions including 
                house shifting, office relocation, vehicle transportation, and commercial goods transport. Our commitment 
                to quality service and customer satisfaction has made us the preferred choice for thousands of families 
                and businesses.
              </p>
              <p className="content-paragraph">
                We understand that moving can be stressful, whether it's relocating your home or shifting your office. 
                That's why we offer end-to-end solutions with professional packing, safe loading, secure transportation, 
                and careful unloading at your destination. Our trained team handles your belongings with utmost care, 
                ensuring they reach safely.
              </p>
              <h3 className="content-subtitle">Our Mission</h3>
              <p className="content-paragraph">
                To provide safe, reliable, and affordable logistics services to our customers across India. We aim to 
                make every move smooth and hassle-free with our professional approach and customer-centric services.
              </p>
              <h3 className="content-subtitle">Why Choose Us?</h3>
              <ul className="content-list">
                <li>Over 25 years of industry experience</li>
                <li>Professional and trained staff</li>
                <li>Complete fleet of vehicles from Bolero pickup to 32ft containers</li>
                <li>Pan India network for seamless interstate shifting</li>
                <li>Competitive and transparent pricing</li>
                <li>Insurance coverage for your peace of mind</li>
                <li>Real-time tracking and customer support</li>
                <li>Specialized handling for fragile and valuable items</li>
              </ul>
              <h3 className="content-subtitle">Our Services Coverage</h3>
              <p className="content-paragraph">
                We serve all areas of Bangalore including Yeshwantpur, Peenya, Mathikere, Jalahalli, Malleshwaram, 
                Rajajinagar, Hebbal, Sanjaynagar, Nagasandra, and surrounding regions. Our pan India network enables 
                us to provide seamless logistics services to major cities including Mumbai, Delhi, Chennai, Hyderabad, 
                Pune, and many more.
              </p>
            </div>
            <div className="about-sidebar">
              <div className="info-card">
                <h3 className="info-card-title">Contact Information</h3>
                <div className="info-item">
                  <MapPin className="info-icon" />
                  <div>
                    <strong>Address:</strong>
                    <p>{companyInfo.address}</p>
                  </div>
                </div>
                <div className="info-item">
                  <Phone className="info-icon" />
                  <div>
                    <strong>Phone:</strong>
                    <p><a href={`tel:${companyInfo.phone}`}>{companyInfo.phone}</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <Mail className="info-icon" />
                  <div>
                    <strong>Email:</strong>
                    <p><a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <Clock className="info-icon" />
                  <div>
                    <strong>Working Hours:</strong>
                    <p>24/7 Customer Support</p>
                  </div>
                </div>
              </div>
              <div className="info-card mt-6">
                <h3 className="info-card-title">Established</h3>
                <p className="text-center text-3xl font-bold text-primary-green mt-4">1996</p>
                <p className="text-center text-muted-foreground mt-2">25+ Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Our Commitment</h2>
          </div>
          <div className="commitment-grid">
            <div className="commitment-item">
              <h3>Safety First</h3>
              <p>We prioritize the safety of your belongings with proper packing materials and careful handling throughout the journey.</p>
            </div>
            <div className="commitment-item">
              <h3>Timely Delivery</h3>
              <p>We understand the importance of time and ensure your goods reach the destination as per schedule.</p>
            </div>
            <div className="commitment-item">
              <h3>Customer Satisfaction</h3>
              <p>Your satisfaction is our priority. We go the extra mile to ensure a smooth and stress-free moving experience.</p>
            </div>
            <div className="commitment-item">
              <h3>Transparent Pricing</h3>
              <p>No hidden charges. We provide clear quotations and maintain complete transparency in our pricing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificate Section - Same style as GFC Packers */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Our Certificates</h2>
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
                {greenFreightCertificates[currentCertificate].type}
              </div>
              <div className="certificate-image-container">
                <img 
                  src={greenFreightCertificates[currentCertificate].image} 
                  alt={greenFreightCertificates[currentCertificate].name}
                  className="certificate-image"
                />
              </div>
              <div className="certificate-info">
                <h3 className="certificate-name">{greenFreightCertificates[currentCertificate].name}</h3>
                <p className="certificate-description">{greenFreightCertificates[currentCertificate].description}</p>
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
            {greenFreightCertificates.map((cert, index) => (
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
    </>
  );
};

export default AboutPage;
