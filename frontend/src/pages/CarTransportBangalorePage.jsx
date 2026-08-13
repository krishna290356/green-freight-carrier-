import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, Car, Truck, Package, Shield } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What is the cost of car transport from Bangalore?",
    answer: "Car transport charges from Bangalore depend on car type and destination. To Chennai: ₹5,000-₹8,000, to Hyderabad: ₹6,000-₹9,000, to Mumbai: ₹12,000-₹18,000, to Delhi: ₹15,000-₹22,000. SUVs and luxury cars may have higher rates."
  },
  {
    question: "Is car transport safe with carrier trucks?",
    answer: "Yes, Green Freight Carrier uses specialized car carrier trucks with hydraulic loading systems. Your car is secured with wheel straps and protective covers. We provide insurance coverage for complete peace of mind."
  },
  {
    question: "How many days does car transport take from Bangalore?",
    answer: "Delivery time varies by distance. To Chennai: 1-2 days, Hyderabad: 2-3 days, Mumbai: 4-5 days, Delhi: 6-8 days. Express car transport options available for urgent requirements."
  },
  {
    question: "Do you provide door-to-door car transport?",
    answer: "Yes, we provide complete door-to-door car transport services. We pick up your car from your location in Bangalore and deliver it to the destination address anywhere in India."
  },
  {
    question: "What documents are required for car transport?",
    answer: "You need to provide RC book copy, insurance documents, PUC certificate, and valid ID proof. For interstate transport, we handle all necessary permits and documentation on your behalf."
  }
];

const CarTransportBangalorePage = () => {
  const serviceSchema = generateServiceSchema(
    "Car Transport Services Bangalore",
    "Safe car transport services in Bangalore. Door-to-door delivery using specialized car carriers. Insurance covered transport across India.",
    ["Bangalore", "Karnataka", "India"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Car Transport Bangalore", url: "https://www.greenfreightcarrier.com/car-transport-bangalore" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Car Transport in Bangalore | Safe Vehicle Shipping"
        description="Best Car Transport Services in Bangalore. Safe vehicle shifting using car carriers. Door-to-door delivery with insurance. Call +91 93535 99399"
        keywords="car transport bangalore, car shifting bangalore, vehicle transport bangalore, car carrier bangalore, car relocation services, automobile transport"
        canonical="https://www.greenfreightcarrier.com/car-transport-bangalore"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Car Transport Bangalore</span>
          </nav>
          <h1 className="page-title">Car Transport Services in Bangalore</h1>
          <p className="page-subtitle">Safe Vehicle Shipping Using Specialized Car Carriers</p>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Car Transport Services in Bangalore</h2>
              <p className="content-paragraph">
                Need reliable <strong>car transport in Bangalore</strong>? Green Freight Carrier offers specialized vehicle transportation services using modern car carrier trucks. Whether you're relocating to a new city, purchased a car from another state, or need to send your vehicle for any reason, we ensure safe and timely delivery across India.
              </p>
              <p className="content-paragraph">
                With over 25 years in the logistics industry, we understand the value of your vehicle. Our professional team handles all types of cars - from hatchbacks to luxury sedans and SUVs - with utmost care and proper insurance coverage for your peace of mind.
              </p>

              <h3 className="content-subtitle">Our Car Transport Services</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Open Car Carrier Transport</h4>
                    <p>Cost-effective transport using multi-car carrier trucks</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Enclosed Car Transport</h4>
                    <p>Premium enclosed carriers for luxury and vintage cars</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Single Car Transport</h4>
                    <p>Dedicated vehicle for urgent or special transport needs</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Door-to-Door Delivery</h4>
                    <p>Complete pickup and delivery service at your convenience</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Types of Vehicles We Transport</h3>
              <div className="car-types-grid">
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>Hatchbacks</span>
                </div>
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>Sedans</span>
                </div>
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>SUVs & MUVs</span>
                </div>
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>Luxury Cars</span>
                </div>
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>Vintage Cars</span>
                </div>
                <div className="car-type">
                  <Car size={28} className="text-primary-green" />
                  <span>Electric Vehicles</span>
                </div>
              </div>

              <h3 className="content-subtitle">Popular Car Transport Routes from Bangalore</h3>
              <div className="areas-tags">
                <span className="area-tag">Bangalore to Delhi</span>
                <span className="area-tag">Bangalore to Mumbai</span>
                <span className="area-tag">Bangalore to Chennai</span>
                <span className="area-tag">Bangalore to Hyderabad</span>
                <span className="area-tag">Bangalore to Pune</span>
                <span className="area-tag">Bangalore to Kolkata</span>
                <span className="area-tag">Bangalore to Ahmedabad</span>
                <span className="area-tag">Bangalore to Goa</span>
              </div>

              <h3 className="content-subtitle">Why Choose Green Freight for Car Transport?</h3>
              <ul className="benefits-list">
                <li><Shield size={20} /> <strong>Specialized Carriers:</strong> Modern car carrier trucks with hydraulic systems</li>
                <li><CheckCircle2 size={20} /> <strong>Insurance Coverage:</strong> Full transit insurance for your vehicle</li>
                <li><CheckCircle2 size={20} /> <strong>No Mileage Added:</strong> Your car is transported, not driven</li>
                <li><CheckCircle2 size={20} /> <strong>Real-Time Tracking:</strong> Track your vehicle throughout transit</li>
                <li><CheckCircle2 size={20} /> <strong>Experienced Team:</strong> Trained professionals for safe loading/unloading</li>
                <li><CheckCircle2 size={20} /> <strong>Competitive Rates:</strong> Best car transport prices in Bangalore</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Book Car Transport</h3>
                  <p>Safe and reliable vehicle shipping from Bangalore</p>
                  <div className="contact-info">
                    <div className="contact-item">
                      <Phone size={20} />
                      <a href="tel:+919353599399">+91 93535 99399</a>
                    </div>
                    <div className="contact-item">
                      <MapPin size={20} />
                      <span>Yeshwantpur, Bangalore - 560022</span>
                    </div>
                  </div>
                  <Button className="btn-primary w-full" asChild>
                    <a href="tel:+919353599399">Call Now</a>
                  </Button>
                  <Button variant="outline" className="w-full mt-3" asChild>
                    <Link to="/contact">Get Quote Online</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="service-links-card mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Related Services</h4>
                  <ul className="sidebar-links">
                    <li><Link to="/bike-transport-bangalore"><Package size={16} /> Bike Transport</Link></li>
                    <li><Link to="/truck-transport-bangalore"><Truck size={16} /> Truck Transport</Link></li>
                    <li><Link to="/goods-transport-bangalore"><Package size={16} /> Goods Transport</Link></li>
                    <li><Link to="/packers-movers-yeshwantpur"><Package size={16} /> Packers Movers</Link></li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Car Transport Charges from Bangalore</h2>
            <p className="section-description">Affordable rates for safe vehicle transportation</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Within Karnataka</h3>
                <div className="price">₹3,000 - ₹6,000</div>
                <p>Mysore, Mangalore, Hubli</p>
                <span className="trip-type">1-2 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>South India</h3>
                <div className="price">₹5,000 - ₹10,000</div>
                <p>Chennai, Hyderabad, Kerala</p>
                <span className="trip-type">2-4 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>West India</h3>
                <div className="price">₹10,000 - ₹18,000</div>
                <p>Mumbai, Pune, Goa</p>
                <span className="trip-type">4-5 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>North India</h3>
                <div className="price">₹15,000 - ₹25,000</div>
                <p>Delhi, Jaipur, UP</p>
                <span className="trip-type">6-8 days delivery</span>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Rates vary based on car type (Hatchback/Sedan/SUV), condition, and exact destination. Contact us for accurate quotes.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about car transport services</p>
          </div>
          <div className="faq-container">
            <Accordion type="single" collapsible className="faq-accordion">
              {pageFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="faq-question">{faq.question}</AccordionTrigger>
                  <AccordionContent className="faq-answer">{faq.answer}</AccordionContent>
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
            <h2 className="cta-title">Need to Transport Your Car?</h2>
            <p className="cta-text">Get instant quote for safe and affordable car transport from Bangalore.</p>
            <div className="cta-buttons">
              <Button size="lg" className="btn-primary" asChild>
                <a href="tel:+919353599399">Call +91 93535 99399</a>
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

export default CarTransportBangalorePage;
