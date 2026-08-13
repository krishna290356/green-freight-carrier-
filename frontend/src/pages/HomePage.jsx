import React from 'react';
import { Truck, Home, Building2, Car, Package, TruckIcon, ArrowRight, Star, Quote, Bike, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema } from '../components/SEOHelmet';
import { services, truckSizes, clients, testimonials } from '../data/mock';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { trackPhoneClick } from '../utils/analytics';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const iconMap = {
  Truck, Home, Building2, Car, Package, TruckIcon
};

// Homepage FAQs optimized for logistics services
const homeFaqs = [
  {
    question: "What logistics services do you offer in Bangalore?",
    answer: "Green Freight Carrier offers comprehensive logistics services including house shifting, truck transport, goods transport, bike transport, and car transport. We serve all Bangalore areas including Yeshwantpur, Peenya, Rajajinagar. Call +91 93535 99399 for a free quote."
  },
  {
    question: "Which is the best transport company in Bangalore?",
    answer: "Green Freight Carrier is a trusted transport and logistics company in Bangalore with 25+ years of experience since 1996. We offer professional freight services, vehicle transport, and goods delivery across Karnataka and India."
  },
  {
    question: "Do you provide goods transport services in Yeshwantpur?",
    answer: "Yes, Green Freight Carrier is based in Yeshwantpur and provides comprehensive goods transport and logistics services throughout Yeshwantpur, Industrial Suburb, and nearby areas."
  },
  {
    question: "What areas do you cover in Bangalore for transport services?",
    answer: "We cover all areas in Bangalore including Yeshwantpur, Peenya, Rajajinagar, Malleshwaram, Hebbal, Whitefield, Electronic City, Koramangala, Indiranagar, JP Nagar, and all other localities. We also provide pan-India transport services."
  },
  {
    question: "Do you offer insurance for goods during transportation?",
    answer: "Yes, Green Freight Carrier provides transit insurance coverage for your belongings during transport. This ensures complete protection of your valuable items during the journey."
  }
];

const HomePage = () => {
  const handleGetQuote = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const schemaData = [
    localBusinessSchema,
    generateFAQSchema(homeFaqs)
  ];

  return (
    <>
      <SEOHelmet
        title="Logistics Services in Bangalore | Green Freight Carrier"
        description="Green Freight Carrier - Trusted transport and logistics company in Bangalore since 1996. Truck transport, goods transport, vehicle shipping. Call +91 93535 99399"
        keywords="logistics services bangalore, transport company bangalore, freight services, goods transport bangalore, truck transport, logistics company"
        canonical="https://www.greenfreightcarrier.com/"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div 
          className="hero-background" 
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1616432043562-3671ea2e5242')` }}
        ></div>
        <div className="container-custom hero-content">
          <h1 className="hero-title">
            Trusted Logistics Services in <span className="text-primary-green">Bangalore</span>
          </h1>
          <p className="hero-subtitle">
            Since 1996 | Truck Transport | Goods Transport | Bike & Car Transport | Pan India Delivery
          </p>
          <div className="hero-cta">
            <Button size="lg" className="btn-primary" onClick={handleGetQuote} data-testid="hero-get-quote-btn">
              Get Free Quote
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button size="lg" variant="outline" className="btn-outline" asChild>
              <Link to="/services" data-testid="hero-services-btn">Our Services</Link>
            </Button>
          </div>
          <div className="hero-features">
            <div className="hero-feature-item">
              <Star className="text-accent-gold" fill="currentColor" size={20} />
              <span>25+ Years Experience</span>
            </div>
            <div className="hero-feature-item">
              <Star className="text-accent-gold" fill="currentColor" size={20} />
              <span>10,000+ Happy Customers</span>
            </div>
            <div className="hero-feature-item">
              <Star className="text-accent-gold" fill="currentColor" size={20} />
              <span>Pan India Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="intro-content">
            <h2 className="section-title">Trusted Transport & Logistics Company in Bangalore</h2>
            <p className="intro-text">
              Looking for reliable <strong>logistics services in Bangalore</strong>? Green Freight Carrier has been the trusted choice for goods transport and freight services since 1996. Based in Yeshwantpur, we serve all areas of Bangalore including Peenya, Rajajinagar, Malleshwaram, Hebbal, and beyond. Our professional team ensures safe handling, loading, transportation, and timely delivery of your goods across Bangalore and North India.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Our Transport & Logistics Services</h2>
            <p className="section-description">
              Comprehensive transport and freight solutions for homes and businesses
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <Card key={service.id} className="service-card" data-testid={`service-card-${service.id}`}>
                  <CardContent className="service-card-content">
                    <div className="service-icon">
                      <Icon size={32} />
                    </div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                    <Link to="/services" className="service-link">
                      Learn More <ArrowRight size={16} />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {/* Internal Links to Service Pages */}
          <div className="service-links-section">
            <h3 className="service-links-title">Explore Our Specialized Services</h3>
            <div className="service-links-grid">
              <Link to="/packers-movers-yeshwantpur" className="service-link-card">
                <MapPin size={24} />
                <span>Packers & Movers Yeshwantpur</span>
              </Link>
              <Link to="/truck-transport-bangalore" className="service-link-card">
                <Truck size={24} />
                <span>Truck Transport Bangalore</span>
              </Link>
              <Link to="/bike-transport-bangalore" className="service-link-card">
                <Bike size={24} />
                <span>Bike Transport Bangalore</span>
              </Link>
              <Link to="/car-transport-bangalore" className="service-link-card">
                <Car size={24} />
                <span>Car Transport Bangalore</span>
              </Link>
              <Link to="/goods-transport-bangalore" className="service-link-card">
                <Package size={24} />
                <span>Goods Transport Bangalore</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Truck Sizes Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Truck Rental Services in Bangalore</h2>
            <p className="section-description">
              All size trucks available for house shifting and goods transport in Bangalore
            </p>
          </div>
          <div className="truck-grid">
            {truckSizes.map((truck, index) => (
              <Card key={index} className="truck-card">
                <CardContent className="truck-card-content">
                  <div className="truck-size">{truck.size}</div>
                  <div className="truck-capacity">{truck.capacity}</div>
                  <div className="truck-ideal">Ideal for: {truck.ideal}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Areas We Serve in Bangalore</h2>
            <p className="section-description">
              Professional packers and movers services across all Bangalore localities
            </p>
          </div>
          <div className="areas-grid">
            <div className="area-column">
              <h3>North Bangalore</h3>
              <ul>
                <li>Yeshwantpur</li>
                <li>Peenya</li>
                <li>Rajajinagar</li>
                <li>Malleshwaram</li>
                <li>Hebbal</li>
                <li>Yelahanka</li>
              </ul>
            </div>
            <div className="area-column">
              <h3>South Bangalore</h3>
              <ul>
                <li>JP Nagar</li>
                <li>Jayanagar</li>
                <li>Banashankari</li>
                <li>BTM Layout</li>
                <li>HSR Layout</li>
                <li>Electronic City</li>
              </ul>
            </div>
            <div className="area-column">
              <h3>East Bangalore</h3>
              <ul>
                <li>Whitefield</li>
                <li>Indiranagar</li>
                <li>Koramangala</li>
                <li>Marathahalli</li>
                <li>KR Puram</li>
                <li>Mahadevapura</li>
              </ul>
            </div>
            <div className="area-column">
              <h3>West Bangalore</h3>
              <ul>
                <li>Vijayanagar</li>
                <li>Nagarbhavi</li>
                <li>Kengeri</li>
                <li>RR Nagar</li>
                <li>Basaveshwarnagar</li>
                <li>Magadi Road</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Why Choose Green Freight Carrier?</h2>
            <p className="section-description">
              Leading packers and movers company in Yeshwantpur, Bangalore
            </p>
          </div>
          <div className="why-choose-grid">
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>25+ Years Experience</h3>
              <p>Trusted packers and movers in Bangalore since 1996 with professional house shifting services</p>
            </div>
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>Trained Professionals</h3>
              <p>Expert team ensuring safe packing and handling of your valuable belongings</p>
            </div>
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>Pan India Network</h3>
              <p>Interstate shifting services covering all major cities including Delhi, Mumbai, Chennai</p>
            </div>
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>Affordable Pricing</h3>
              <p>Competitive rates for house shifting, truck rental, and goods transport in Bangalore</p>
            </div>
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>Complete Fleet</h3>
              <p>All truck sizes from mini truck to 32ft container available for rent</p>
            </div>
            <div className="why-choose-item">
              <div className="why-icon">✓</div>
              <h3>Insurance Coverage</h3>
              <p>Safe and insured transportation for household goods, bikes, and cars</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Trusted by Leading Companies</h2>
            <p className="section-description">
              Corporate relocation and logistics partner for top businesses in Bangalore
            </p>
          </div>
          <div className="clients-slider">
            <div className="clients-slider-track">
              {[...clients, ...clients].map((client, index) => (
                <div key={index} className="client-item">
                  <div className="client-logo-image">
                    <img src={client.logo} alt={`${client.name} - Corporate client of Green Freight Carrier packers and movers`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Customer Reviews</h2>
            <p className="section-description">
              What our customers say about our packers and movers services in Bangalore
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="testimonial-card">
                <CardContent className="testimonial-content">
                  <Quote className="quote-icon" size={32} />
                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-author">
                    <div>
                      <div className="author-name">{testimonial.name}</div>
                      <div className="author-location">{testimonial.location}</div>
                    </div>
                    <span className="testimonial-badge">{testimonial.service}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-light" id="faq">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">
              Common questions about packers and movers services in Bangalore
            </p>
          </div>
          <div className="faq-container">
            <Accordion type="single" collapsible className="faq-accordion">
              {homeFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="faq-question">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="faq-answer">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">Need Logistics Services in Bangalore?</h2>
            <p className="cta-text">
              Get a free quote for goods transport, vehicle shipping, or freight services. Call us now!
            </p>
            <div className="cta-buttons">
              <Button size="lg" className="btn-primary" asChild>
                <a href="tel:+919353599399" onClick={() => trackPhoneClick('homepage_cta', '+919353599399')}>Call +91 93535 99399</a>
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

export default HomePage;
