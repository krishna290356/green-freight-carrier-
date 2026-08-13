import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, Bike, Truck, Package, Shield } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What is the cost of bike transport in Bangalore?",
    answer: "Bike transport charges from Bangalore vary by destination. Local shifting within Bangalore costs ₹500-₹1,500. Interstate transport to Delhi costs ₹4,000-₹6,000, to Mumbai ₹3,000-₹5,000, and to Chennai ₹2,000-₹3,500. Contact Green Freight Carrier for exact quotes."
  },
  {
    question: "Is bike transport safe with Green Freight Carrier?",
    answer: "Yes, we ensure 100% safe bike transport. Your bike is secured in enclosed containers with proper padding and tie-downs. We provide insurance coverage and real-time tracking for all bike shipments."
  },
  {
    question: "How many days does bike transport take from Bangalore?",
    answer: "Delivery time depends on distance. Within Karnataka: 1-2 days. To Chennai/Hyderabad: 2-3 days. To Mumbai/Pune: 4-5 days. To Delhi/North India: 5-7 days. Express delivery options available."
  },
  {
    question: "Do you provide door-to-door bike transport?",
    answer: "Yes, Green Freight Carrier provides complete door-to-door bike transport services. We pick up your bike from your location and deliver it to the destination address anywhere in India."
  },
  {
    question: "What documents are required for bike transport?",
    answer: "You need to provide RC book copy, ID proof (Aadhar/PAN), and insurance documents. For interstate transport, we handle all necessary permits and documentation."
  }
];

const BikeTransportBangalorePage = () => {
  const serviceSchema = generateServiceSchema(
    "Bike Transport Services Bangalore",
    "Safe and affordable bike transport services in Bangalore. Door-to-door delivery across India with insurance coverage.",
    ["Bangalore", "Karnataka", "India"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Bike Transport Bangalore", url: "https://www.greenfreightcarrier.com/bike-transport-bangalore" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Bike Transport in Bangalore | Safe Two-Wheeler Shipping"
        description="Safe Bike Transport Services in Bangalore. Door-to-door delivery across India. Insurance covered. Affordable rates. Call +91 93535 99399 for booking."
        keywords="bike transport bangalore, two wheeler transport bangalore, bike shifting bangalore, motorcycle transport, bike courier bangalore, bike parcel service"
        canonical="https://www.greenfreightcarrier.com/bike-transport-bangalore"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Bike Transport Bangalore</span>
          </nav>
          <h1 className="page-title">Bike Transport Services in Bangalore</h1>
          <p className="page-subtitle">Safe & Affordable Two-Wheeler Transport Across India</p>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Bike Transport Services in Bangalore</h2>
              <p className="content-paragraph">
                Looking for safe and reliable <strong>bike transport in Bangalore</strong>? Green Freight Carrier specializes in two-wheeler transportation across India. Whether you're relocating, selling your bike to another city, or need to send your motorcycle for servicing, we ensure your bike reaches its destination safely and on time.
              </p>
              <p className="content-paragraph">
                With 25+ years of experience in logistics, we understand the care required for transporting bikes. Our enclosed containers, professional handling, and insurance coverage guarantee complete protection for your two-wheeler during transit from Bangalore to any destination in India.
              </p>

              <h3 className="content-subtitle">Our Bike Transport Services</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Door-to-Door Bike Transport</h4>
                    <p>We pick up from your location and deliver to destination address</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Enclosed Container Transport</h4>
                    <p>Bikes transported in secure, weatherproof enclosed containers</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Insurance Coverage</h4>
                    <p>Transit insurance available for complete peace of mind</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Real-Time Tracking</h4>
                    <p>Track your bike's location throughout the journey</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Types of Bikes We Transport</h3>
              <div className="bike-types-grid">
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Scooters & Scooty</span>
                </div>
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Motorcycles</span>
                </div>
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Sports Bikes</span>
                </div>
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Super Bikes</span>
                </div>
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Electric Bikes</span>
                </div>
                <div className="bike-type">
                  <Bike size={28} className="text-primary-green" />
                  <span>Vintage Bikes</span>
                </div>
              </div>

              <h3 className="content-subtitle">Popular Bike Transport Routes from Bangalore</h3>
              <div className="areas-tags">
                <span className="area-tag">Bangalore to Delhi</span>
                <span className="area-tag">Bangalore to Mumbai</span>
                <span className="area-tag">Bangalore to Chennai</span>
                <span className="area-tag">Bangalore to Hyderabad</span>
                <span className="area-tag">Bangalore to Pune</span>
                <span className="area-tag">Bangalore to Kolkata</span>
                <span className="area-tag">Bangalore to Goa</span>
                <span className="area-tag">Bangalore to Mysore</span>
              </div>

              <h3 className="content-subtitle">Why Choose Green Freight for Bike Transport?</h3>
              <ul className="benefits-list">
                <li><Shield size={20} /> <strong>Safe Handling:</strong> Professional team trained in bike handling</li>
                <li><CheckCircle2 size={20} /> <strong>Enclosed Transport:</strong> Protection from weather and damage</li>
                <li><CheckCircle2 size={20} /> <strong>Insurance Available:</strong> Coverage for any transit damage</li>
                <li><CheckCircle2 size={20} /> <strong>Pan India Network:</strong> Delivery to all major cities</li>
                <li><CheckCircle2 size={20} /> <strong>Affordable Rates:</strong> Competitive bike transport charges</li>
                <li><CheckCircle2 size={20} /> <strong>Timely Delivery:</strong> Committed delivery schedules</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Book Bike Transport</h3>
                  <p>Safe and affordable bike shipping from Bangalore</p>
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
                    <li><Link to="/car-transport-bangalore"><Package size={16} /> Car Transport</Link></li>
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
            <h2 className="section-title">Bike Transport Charges from Bangalore</h2>
            <p className="section-description">Affordable rates for safe two-wheeler transport</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Within Bangalore</h3>
                <div className="price">₹500 - ₹1,500</div>
                <p>Local bike shifting</p>
                <span className="trip-type">Same day delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Within Karnataka</h3>
                <div className="price">₹1,500 - ₹2,500</div>
                <p>Mysore, Mangalore, Hubli</p>
                <span className="trip-type">1-2 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>South India</h3>
                <div className="price">₹2,000 - ₹4,000</div>
                <p>Chennai, Hyderabad, Kerala</p>
                <span className="trip-type">2-4 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>North India</h3>
                <div className="price">₹4,000 - ₹7,000</div>
                <p>Delhi, Mumbai, Kolkata</p>
                <span className="trip-type">5-7 days delivery</span>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Rates vary based on bike type, weight, and exact destination. Contact us for accurate quotes.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about bike transport services</p>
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
            <h2 className="cta-title">Need to Transport Your Bike?</h2>
            <p className="cta-text">Get instant quote for safe and affordable bike transport from Bangalore.</p>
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

export default BikeTransportBangalorePage;
