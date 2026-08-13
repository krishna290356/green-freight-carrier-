import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from './SEOHelmet';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { MapPin, Phone, CheckCircle2, Truck, Clock, Shield } from 'lucide-react';
import { trackPhoneClick } from '../utils/analytics';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export const StateTransportPage = ({
  stateName,
  stateCode,
  distance,
  transitDays,
  route,
  cities,
  pricing,
  faqs,
  relatedRoutes
}) => {
  const serviceSchema = generateServiceSchema(
    `Bangalore to ${stateName} Transport Services`,
    `Professional packers and movers, goods transport services from Bangalore to ${stateName}. House shifting, bike, car transport with door-to-door delivery.`,
    ["Bangalore", stateName, "Karnataka"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: `Bangalore to ${stateName}`, url: `https://www.greenfreightcarrier.com/bangalore-to-${stateCode}-transport` }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(faqs)];

  return (
    <>
      <SEOHelmet
        title={`Bangalore to ${stateName} Transport | Packers & Movers`}
        description={`Reliable Bangalore to ${stateName} transport services. House shifting, bike & car transport, goods cargo. Door-to-door delivery. Call +91 93535 99399`}
        keywords={`bangalore to ${stateName.toLowerCase()} transport, packers movers bangalore to ${stateName.toLowerCase()}, bangalore ${stateName.toLowerCase()} cargo, house shifting bangalore to ${stateName.toLowerCase()}`}
        canonical={`https://www.greenfreightcarrier.com/bangalore-to-${stateCode}-transport`}
        schemaData={schemaData}
      />

      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Bangalore to {stateName} Transport</span>
          </nav>
          <h1 className="page-title">Bangalore to {stateName} Transport Services</h1>
          <p className="page-subtitle">Reliable Packers Movers & Cargo Services | {distance} | {transitDays} Delivery</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Bangalore to {stateName} Transport Services</h2>
              <p className="content-paragraph">
                Looking for reliable <strong>Bangalore to {stateName} transport services</strong>? Green Freight Carrier is your trusted partner for all relocation and cargo needs between Bangalore and {stateName}. With 25+ years of experience, we provide professional house shifting, vehicle transport, and goods cargo services with guaranteed safe delivery.
              </p>
              <p className="content-paragraph">
                The Bangalore to {stateName} route covers approximately {distance} via {route}. Our experienced drivers and well-maintained fleet ensure your belongings reach {stateName} safely within {transitDays}.
              </p>

              <h3 className="content-subtitle">Our Bangalore to {stateName} Services</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>House Shifting Bangalore to {stateName}</h4>
                    <p>Complete household relocation with packing, loading, transport & unpacking</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Bike Transport Bangalore to {stateName}</h4>
                    <p>Safe two-wheeler transport in enclosed containers with insurance</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Car Transport Bangalore to {stateName}</h4>
                    <p>Vehicle shipping using specialized car carrier trucks</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Goods & Cargo Transport</h4>
                    <p>Commercial cargo, industrial goods, and bulk shipments</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Areas Covered in {stateName}</h3>
              <div className="areas-tags">
                {cities.map((city, index) => (
                  <span key={index} className="area-tag">{city}</span>
                ))}
              </div>

              <h3 className="content-subtitle">Why Choose Us for Bangalore to {stateName} Transport?</h3>
              <ul className="benefits-list">
                <li><Truck size={20} /> <strong>Regular Service:</strong> Frequent departures from Bangalore to {stateName}</li>
                <li><Clock size={20} /> <strong>Timely Delivery:</strong> {transitDays} guaranteed delivery</li>
                <li><Shield size={20} /> <strong>Safe Transit:</strong> GPS tracking and insurance coverage</li>
                <li><CheckCircle2 size={20} /> <strong>Door-to-Door:</strong> Pickup from Bangalore, delivery across {stateName}</li>
                <li><CheckCircle2 size={20} /> <strong>All Vehicle Sizes:</strong> Mini trucks to 32ft containers</li>
                <li><CheckCircle2 size={20} /> <strong>Affordable Rates:</strong> Competitive pricing with no hidden charges</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Get Quote for {stateName}</h3>
                  <p>Bangalore to {stateName} transport</p>
                  <div className="contact-info">
                    <div className="contact-item">
                      <Phone size={20} />
                      <a href="tel:+919353599399" onClick={() => trackPhoneClick(`state_page_${stateCode}`, '+919353599399')}>+91 93535 99399</a>
                    </div>
                    <div className="contact-item">
                      <MapPin size={20} />
                      <span>Yeshwantpur, Bangalore</span>
                    </div>
                  </div>
                  <Button className="btn-primary w-full" asChild>
                    <a href="tel:+919353599399" onClick={() => trackPhoneClick(`state_page_${stateCode}_cta`, '+919353599399')}>Call Now</a>
                  </Button>
                  <Button variant="outline" className="w-full mt-3" asChild>
                    <Link to="/contact">Get Quote Online</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="route-info-card mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Route Information</h4>
                  <div className="route-details">
                    <div className="route-item">
                      <span>Distance:</span>
                      <strong>{distance}</strong>
                    </div>
                    <div className="route-item">
                      <span>Transit Time:</span>
                      <strong>{transitDays}</strong>
                    </div>
                    <div className="route-item">
                      <span>Route:</span>
                      <strong>{route}</strong>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-links-card mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Other Routes</h4>
                  <ul className="sidebar-links">
                    {relatedRoutes.map((r, index) => (
                      <li key={index}><Link to={r.url}><Truck size={16} /> {r.name}</Link></li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Bangalore to {stateName} Transport Rates</h2>
            <p className="section-description">Affordable pricing for all transport services</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>1 BHK Shifting</h3>
                <div className="price">{pricing.bhk1}</div>
                <p>Complete house shifting</p>
                <span className="trip-type">{transitDays} delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>2-3 BHK Shifting</h3>
                <div className="price">{pricing.bhk2}</div>
                <p>Full household relocation</p>
                <span className="trip-type">{transitDays} delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>Bike Transport</h3>
                <div className="price">{pricing.bike}</div>
                <p>Two-wheeler shipping</p>
                <span className="trip-type">{transitDays} delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Car Transport</h3>
                <div className="price">{pricing.car}</div>
                <p>Vehicle carrier transport</p>
                <span className="trip-type">{transitDays} delivery</span>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Rates vary based on goods volume, vehicle type, and specific requirements. Contact us for accurate quotes.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about Bangalore to {stateName} transport</p>
          </div>
          <div className="faq-container">
            <Accordion type="single" collapsible className="faq-accordion">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="faq-question">{faq.question}</AccordionTrigger>
                  <AccordionContent className="faq-answer">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">Need Transport from Bangalore to {stateName}?</h2>
            <p className="cta-text">Get instant quote for reliable and affordable transport services.</p>
            <div className="cta-buttons">
              <Button size="lg" className="btn-primary" asChild>
                <a href="tel:+919353599399" onClick={() => trackPhoneClick(`state_cta_${stateCode}`, '+919353599399')}>Call +91 93535 99399</a>
              </Button>
              <Button size="lg" variant="outline" className="btn-outline-white" asChild>
                <Link to="/contact">Get Free Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StateTransportPage;
