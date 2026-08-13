import React from 'react';
import { SEOHelmet } from '../components/SEOHelmet';
import { services, truckSizes } from '../data/mock';
import { Truck, Home, Building2, Car, Package, TruckIcon, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const iconMap = {
  Truck, Home, Building2, Car, Package, TruckIcon
};

const ServicesPage = () => {
  return (
    <>
      <SEOHelmet
        title="Our Services - Logistics and Transportation in Yeshwantpur | Green Freight Carrier"
        description="Complete logistics services in Bangalore - House shifting, office relocation, vehicle transport, truck rental, commercial goods transport. Professional moving solutions."
        keywords="house shifting bangalore, office shifting, vehicle transport bangalore, truck rental bangalore, logistics services, commercial goods transport, home relocation, bike transport, car transport"
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Our Logistics Services</h1>
          <p className="page-subtitle">Comprehensive Moving and Transportation Solutions in Bangalore</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="services-detail-grid">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="service-detail-card">
                  <CardContent className="service-detail-content">
                    <div className="service-detail-icon">
                      <Icon size={48} />
                    </div>
                    <h2 className="service-detail-title">{service.title}</h2>
                    <p className="service-detail-description">{service.description}</p>
                    <div className="service-features">
                      <div className="feature-item">
                        <CheckCircle2 size={18} className="text-primary-green" />
                        <span>Professional Team</span>
                      </div>
                      <div className="feature-item">
                        <CheckCircle2 size={18} className="text-primary-green" />
                        <span>Safe & Secure</span>
                      </div>
                      <div className="feature-item">
                        <CheckCircle2 size={18} className="text-primary-green" />
                        <span>Affordable Rates</span>
                      </div>
                      <div className="feature-item">
                        <CheckCircle2 size={18} className="text-primary-green" />
                        <span>Pan India Coverage</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Truck Rental Services in Bangalore</h2>
            <p className="section-description">
              All size trucks available - Bolero pickup to 32ft container for rent
            </p>
          </div>
          <div className="truck-detail-grid">
            {truckSizes.map((truck, index) => (
              <Card key={index} className="truck-detail-card">
                <CardContent className="truck-detail-content">
                  <div className="truck-detail-header">
                    <TruckIcon size={32} className="text-primary-green" />
                    <h3 className="truck-detail-size">{truck.size} Truck</h3>
                  </div>
                  <div className="truck-detail-info">
                    <div className="truck-info-item">
                      <span className="truck-info-label">Capacity:</span>
                      <span className="truck-info-value">{truck.capacity}</span>
                    </div>
                    <div className="truck-info-item">
                      <span className="truck-info-label">Ideal for:</span>
                      <span className="truck-info-value">{truck.ideal}</span>
                    </div>
                  </div>
                  <Button className="w-full btn-primary mt-4" asChild>
                    <Link to="/contact">Get Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Service Areas in Bangalore</h2>
            <p className="section-description">
              We provide logistics and transportation services across Bangalore
            </p>
          </div>
          <div className="areas-grid">
            <div className="area-item">Yeshwantpur</div>
            <div className="area-item">Peenya</div>
            <div className="area-item">Mathikere</div>
            <div className="area-item">Jalahalli</div>
            <div className="area-item">Malleshwaram</div>
            <div className="area-item">Rajajinagar</div>
            <div className="area-item">Hebbal</div>
            <div className="area-item">Sanjaynagar</div>
            <div className="area-item">Nagasandra</div>
            <div className="area-item">Tumkur Road</div>
            <div className="area-item">Industrial Suburb</div>
            <div className="area-item">All Bangalore Areas</div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">Need Reliable Packers and Movers?</h2>
            <p className="cta-text">
              Contact us for professional house shifting, office relocation, and vehicle transport services
            </p>
            <Button size="lg" className="btn-primary" asChild>
              <Link to="/contact">Request Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
