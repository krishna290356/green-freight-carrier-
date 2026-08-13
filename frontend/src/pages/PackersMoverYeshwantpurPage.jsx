import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, ArrowRight, Truck, Home, Package } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What are the packers and movers charges in Yeshwantpur?",
    answer: "Packers and movers charges in Yeshwantpur vary based on goods volume and distance. Local shifting for 1BHK starts from ₹4,000-₹7,000, 2BHK from ₹7,000-₹12,000, and 3BHK from ₹12,000-₹18,000. Contact Green Freight Carrier at +91 93535 99399 for accurate quotes."
  },
  {
    question: "Which is the best packers and movers in Yeshwantpur?",
    answer: "Green Freight Carrier is the most trusted packers and movers in Yeshwantpur with 25+ years of experience. Located in Industrial Suburb, 2nd Stage, we provide professional house shifting, office relocation, and vehicle transport services."
  },
  {
    question: "Do you provide same-day shifting services in Yeshwantpur?",
    answer: "Yes, we offer same-day and express shifting services in Yeshwantpur and nearby areas like Peenya, Rajajinagar, and Malleshwaram. Book in advance for guaranteed same-day service."
  },
  {
    question: "What areas near Yeshwantpur do you cover?",
    answer: "We cover all areas near Yeshwantpur including Industrial Suburb, Peenya, Jalahalli, Mathikere, Malleshwaram, Rajajinagar, Nagasandra, Goraguntepalya, and surrounding localities."
  },
  {
    question: "Do you provide packing materials in Yeshwantpur?",
    answer: "Yes, Green Freight Carrier provides all packing materials including corrugated boxes, bubble wrap, foam sheets, and cartons. Our professional packers ensure safe packing of all your belongings."
  }
];

const PackersMoverYeshwantpurPage = () => {
  const serviceSchema = generateServiceSchema(
    "Packers and Movers Yeshwantpur",
    "Professional packers and movers services in Yeshwantpur, Bangalore. House shifting, office relocation, and safe transportation services.",
    ["Yeshwantpur", "Bangalore", "Karnataka"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Packers and Movers Yeshwantpur", url: "https://www.greenfreightcarrier.com/packers-movers-yeshwantpur" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Packers and Movers in Yeshwantpur | Green Freight"
        description="Best Packers and Movers in Yeshwantpur, Bangalore. Professional house shifting & relocation services since 1996. Free quotes. Call +91 93535 99399"
        keywords="packers and movers in yeshwantpur, packers movers yeshwantpur bangalore, house shifting yeshwantpur, movers packers yeshwantpur, relocation services yeshwantpur"
        canonical="https://www.greenfreightcarrier.com/packers-movers-yeshwantpur"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Packers and Movers Yeshwantpur</span>
          </nav>
          <h1 className="page-title">Packers and Movers in Yeshwantpur</h1>
          <p className="page-subtitle">Trusted House Shifting & Relocation Services Since 1996</p>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Packers and Movers in Yeshwantpur, Bangalore</h2>
              <p className="content-paragraph">
                Looking for reliable <strong>packers and movers in Yeshwantpur</strong>? Green Freight Carrier is your trusted partner for all house shifting and relocation needs in Yeshwantpur and surrounding areas. With over 25 years of experience serving Bangalore, we provide professional packing, safe loading, secure transportation, and timely delivery of your belongings.
              </p>
              <p className="content-paragraph">
                Based in Industrial Suburb, 2nd Stage, Yeshwantpur, we understand the local area better than anyone. Whether you're moving within Yeshwantpur, relocating to Peenya, Malleshwaram, or shifting to any part of Bangalore, our experienced team ensures a smooth and stress-free moving experience.
              </p>

              <h3 className="content-subtitle">Our Packers and Movers Services in Yeshwantpur</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>House Shifting in Yeshwantpur</h4>
                    <p>Complete household moving with professional packing and safe transportation</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Office Relocation</h4>
                    <p>Corporate moving services for offices and businesses in Yeshwantpur</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Local Shifting Services</h4>
                    <p>Same-day local shifting within Yeshwantpur and nearby areas</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Interstate Relocation</h4>
                    <p>Long-distance moving from Yeshwantpur to any city in India</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Areas We Cover Near Yeshwantpur</h3>
              <p className="content-paragraph">
                Our packers and movers services extend to all localities near Yeshwantpur including:
              </p>
              <div className="areas-tags">
                <span className="area-tag">Industrial Suburb</span>
                <span className="area-tag">Peenya</span>
                <span className="area-tag">Jalahalli</span>
                <span className="area-tag">Mathikere</span>
                <span className="area-tag">Malleshwaram</span>
                <span className="area-tag">Rajajinagar</span>
                <span className="area-tag">Nagasandra</span>
                <span className="area-tag">Goraguntepalya</span>
                <span className="area-tag">Tumkur Road</span>
                <span className="area-tag">Sanjaynagar</span>
              </div>

              <h3 className="content-subtitle">Why Choose Green Freight Carrier in Yeshwantpur?</h3>
              <ul className="benefits-list">
                <li><CheckCircle2 size={20} /> <strong>Local Expertise:</strong> Based in Yeshwantpur with deep knowledge of the area</li>
                <li><CheckCircle2 size={20} /> <strong>25+ Years Experience:</strong> Trusted by thousands of families since 1996</li>
                <li><CheckCircle2 size={20} /> <strong>Professional Team:</strong> Trained packers and movers for safe handling</li>
                <li><CheckCircle2 size={20} /> <strong>Affordable Rates:</strong> Competitive pricing with no hidden charges</li>
                <li><CheckCircle2 size={20} /> <strong>Insurance Coverage:</strong> Transit insurance for your belongings</li>
                <li><CheckCircle2 size={20} /> <strong>All Truck Sizes:</strong> Mini trucks to 32ft containers available</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Get Free Quote</h3>
                  <p>Contact us for packers and movers services in Yeshwantpur</p>
                  <div className="contact-info">
                    <div className="contact-item">
                      <Phone size={20} />
                      <a href="tel:+919353599399">+91 93535 99399</a>
                    </div>
                    <div className="contact-item">
                      <MapPin size={20} />
                      <span>Industrial Suburb, 2nd Stage, Yeshwantpur, Bangalore - 560022</span>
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
                  <h4 className="font-semibold mb-3">Our Other Services</h4>
                  <ul className="sidebar-links">
                    <li><Link to="/truck-transport-bangalore"><Truck size={16} /> Truck Transport Bangalore</Link></li>
                    <li><Link to="/bike-transport-bangalore"><Package size={16} /> Bike Transport</Link></li>
                    <li><Link to="/car-transport-bangalore"><Home size={16} /> Car Transport</Link></li>
                    <li><Link to="/goods-transport-bangalore"><Package size={16} /> Goods Transport</Link></li>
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
            <h2 className="section-title">Packers and Movers Rates in Yeshwantpur</h2>
            <p className="section-description">Transparent pricing with no hidden charges</p>
          </div>
          <div className="pricing-grid">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>1 BHK Shifting</h3>
                <div className="price">₹4,000 - ₹7,000</div>
                <p>Local shifting within Yeshwantpur</p>
                <ul>
                  <li>Professional packing</li>
                  <li>Loading & unloading</li>
                  <li>Transportation</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>2 BHK Shifting</h3>
                <div className="price">₹7,000 - ₹12,000</div>
                <p>Local shifting within Bangalore</p>
                <ul>
                  <li>Complete packing materials</li>
                  <li>Furniture dismantling</li>
                  <li>Insurance coverage</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>3 BHK Shifting</h3>
                <div className="price">₹12,000 - ₹18,000</div>
                <p>Local shifting within Bangalore</p>
                <ul>
                  <li>Premium packing</li>
                  <li>Dedicated team</li>
                  <li>Same-day delivery</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Prices may vary based on goods volume, distance, and specific requirements. Contact us for accurate quotes.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about packers and movers in Yeshwantpur</p>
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
            <h2 className="cta-title">Need Packers and Movers in Yeshwantpur?</h2>
            <p className="cta-text">Get a free quote today. Professional service at affordable rates.</p>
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

export default PackersMoverYeshwantpurPage;
