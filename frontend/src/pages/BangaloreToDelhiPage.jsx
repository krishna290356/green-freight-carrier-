import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, Truck, Package, Home, Clock, Shield } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What is the cost of transport from Bangalore to Delhi?",
    answer: "Transport charges from Bangalore to Delhi vary by shipment type. Household goods: ₹15,000-₹40,000 (1-3BHK), Bike transport: ₹4,000-₹6,000, Car transport: ₹15,000-₹22,000, Goods transport: ₹12-22/kg. Contact Green Freight Carrier for exact quotes."
  },
  {
    question: "How many days does it take to transport goods from Bangalore to Delhi?",
    answer: "Transit time from Bangalore to Delhi is typically 5-7 days for standard delivery. Express delivery options are available in 4-5 days. The distance is approximately 2,150 km via NH44."
  },
  {
    question: "Do you provide door-to-door delivery in Delhi NCR?",
    answer: "Yes, Green Freight Carrier provides complete door-to-door delivery services covering all areas of Delhi NCR including New Delhi, Gurgaon, Noida, Ghaziabad, Faridabad, and surrounding regions."
  },
  {
    question: "Is insurance available for Bangalore to Delhi transport?",
    answer: "Yes, we provide transit insurance for all shipments from Bangalore to Delhi. Insurance coverage protects your goods against damage or loss during transportation."
  },
  {
    question: "What items can be transported from Bangalore to Delhi?",
    answer: "We transport household goods, office furniture, vehicles (bikes & cars), commercial cargo, industrial machinery, electronics, and all types of goods from Bangalore to Delhi and North India."
  }
];

const BangaloreToDelhiPage = () => {
  const serviceSchema = generateServiceSchema(
    "Bangalore to Delhi Transport Services",
    "Professional packers and movers, goods transport services from Bangalore to Delhi. House shifting, bike, car transport with door-to-door delivery.",
    ["Bangalore", "Delhi", "Delhi NCR", "North India"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Bangalore to Delhi", url: "https://www.greenfreightcarrier.com/bangalore-to-delhi-transport" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Bangalore to Delhi Transport | Packers Movers & Cargo"
        description="Reliable Bangalore to Delhi transport services. House shifting, bike & car transport, goods cargo. Door-to-door delivery. Call +91 93535 99399"
        keywords="bangalore to delhi transport, packers movers bangalore to delhi, bangalore delhi cargo, house shifting bangalore to delhi, bike transport bangalore to delhi"
        canonical="https://www.greenfreightcarrier.com/bangalore-to-delhi-transport"
        schemaData={schemaData}
      />

      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Bangalore to Delhi Transport</span>
          </nav>
          <h1 className="page-title">Bangalore to Delhi Transport Services</h1>
          <p className="page-subtitle">Reliable Packers Movers & Cargo Services | 2,150 KM | 5-7 Days Delivery</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Bangalore to Delhi Transport Services</h2>
              <p className="content-paragraph">
                Looking for reliable <strong>Bangalore to Delhi transport services</strong>? Green Freight Carrier is your trusted partner for all relocation and cargo needs between Bangalore and Delhi NCR. With 25+ years of experience, we provide professional house shifting, vehicle transport, and goods cargo services with guaranteed safe delivery.
              </p>
              <p className="content-paragraph">
                The Bangalore to Delhi route covers approximately 2,150 km via NH44, passing through Karnataka, Andhra Pradesh, Telangana, Maharashtra, Madhya Pradesh, and Uttar Pradesh. Our experienced drivers and well-maintained fleet ensure your belongings reach Delhi safely within 5-7 days.
              </p>

              <h3 className="content-subtitle">Our Bangalore to Delhi Services</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>House Shifting Bangalore to Delhi</h4>
                    <p>Complete household relocation with packing, loading, transport & unpacking</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Bike Transport Bangalore to Delhi</h4>
                    <p>Safe two-wheeler transport in enclosed containers with insurance</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Car Transport Bangalore to Delhi</h4>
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

              <h3 className="content-subtitle">Areas Covered in Delhi NCR</h3>
              <div className="areas-tags">
                <span className="area-tag">New Delhi</span>
                <span className="area-tag">Gurgaon</span>
                <span className="area-tag">Noida</span>
                <span className="area-tag">Ghaziabad</span>
                <span className="area-tag">Faridabad</span>
                <span className="area-tag">Greater Noida</span>
                <span className="area-tag">Dwarka</span>
                <span className="area-tag">Rohini</span>
                <span className="area-tag">Saket</span>
                <span className="area-tag">Connaught Place</span>
              </div>

              <h3 className="content-subtitle">Why Choose Us for Bangalore to Delhi Transport?</h3>
              <ul className="benefits-list">
                <li><Truck size={20} /> <strong>Regular Service:</strong> Weekly departures from Bangalore to Delhi</li>
                <li><Clock size={20} /> <strong>Timely Delivery:</strong> 5-7 days guaranteed delivery</li>
                <li><Shield size={20} /> <strong>Safe Transit:</strong> GPS tracking and insurance coverage</li>
                <li><CheckCircle2 size={20} /> <strong>Door-to-Door:</strong> Pickup from Bangalore, delivery in Delhi NCR</li>
                <li><CheckCircle2 size={20} /> <strong>All Vehicle Sizes:</strong> Mini trucks to 32ft containers</li>
                <li><CheckCircle2 size={20} /> <strong>Affordable Rates:</strong> Competitive pricing with no hidden charges</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Get Quote for Delhi</h3>
                  <p>Bangalore to Delhi transport services</p>
                  <div className="contact-info">
                    <div className="contact-item">
                      <Phone size={20} />
                      <a href="tel:+919353599399">+91 93535 99399</a>
                    </div>
                    <div className="contact-item">
                      <MapPin size={20} />
                      <span>Yeshwantpur, Bangalore</span>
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

              <Card className="route-info-card mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Route Information</h4>
                  <div className="route-details">
                    <div className="route-item">
                      <span>Distance:</span>
                      <strong>2,150 KM</strong>
                    </div>
                    <div className="route-item">
                      <span>Transit Time:</span>
                      <strong>5-7 Days</strong>
                    </div>
                    <div className="route-item">
                      <span>Route:</span>
                      <strong>Via NH44</strong>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-links-card mt-6">
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-3">Other Routes</h4>
                  <ul className="sidebar-links">
                    <li><Link to="/bangalore-to-mumbai-transport"><Truck size={16} /> Bangalore to Mumbai</Link></li>
                    <li><Link to="/bangalore-to-chennai-transport"><Truck size={16} /> Bangalore to Chennai</Link></li>
                    <li><Link to="/bangalore-to-hyderabad-transport"><Truck size={16} /> Bangalore to Hyderabad</Link></li>
                    <li><Link to="/bangalore-to-pune-transport"><Truck size={16} /> Bangalore to Pune</Link></li>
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
            <h2 className="section-title">Bangalore to Delhi Transport Rates</h2>
            <p className="section-description">Affordable pricing for all transport services</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>1 BHK Shifting</h3>
                <div className="price">₹15,000 - ₹22,000</div>
                <p>Complete house shifting</p>
                <span className="trip-type">5-7 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>2-3 BHK Shifting</h3>
                <div className="price">₹25,000 - ₹40,000</div>
                <p>Full household relocation</p>
                <span className="trip-type">5-7 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>Bike Transport</h3>
                <div className="price">₹4,000 - ₹6,000</div>
                <p>Two-wheeler shipping</p>
                <span className="trip-type">5-7 days delivery</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Car Transport</h3>
                <div className="price">₹15,000 - ₹22,000</div>
                <p>Vehicle carrier transport</p>
                <span className="trip-type">6-8 days delivery</span>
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
            <p className="section-description">Common questions about Bangalore to Delhi transport</p>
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

      <section className="cta-section">
        <div className="container-custom">
          <div className="cta-content">
            <h2 className="cta-title">Need Transport from Bangalore to Delhi?</h2>
            <p className="cta-text">Get instant quote for reliable and affordable transport services.</p>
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

export default BangaloreToDelhiPage;
