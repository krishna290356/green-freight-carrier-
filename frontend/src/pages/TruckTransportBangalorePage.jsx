import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, Truck, Package, Home } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What are the truck transport charges in Bangalore?",
    answer: "Truck transport charges in Bangalore depend on truck size and distance. Mini truck (Tata Ace) starts from ₹1,500-₹2,500 for local trips. 14ft trucks range from ₹3,000-₹5,000, and 20ft trucks from ₹5,000-₹8,000. Contact Green Freight Carrier for exact quotes."
  },
  {
    question: "Which trucks are available for rent in Bangalore?",
    answer: "Green Freight Carrier offers all truck sizes in Bangalore: Bolero Pickup, Tata Ace, 14ft/17ft/20ft/24ft/32ft trucks and containers. We have open trucks, closed containers, and specialized vehicles for different cargo types."
  },
  {
    question: "Do you provide truck transport for long distance?",
    answer: "Yes, we provide truck transport services from Bangalore to all major cities in India including Delhi, Mumbai, Chennai, Hyderabad, Kolkata, and North India. We specialize in long-distance goods transportation."
  },
  {
    question: "Can I book a truck for same-day delivery in Bangalore?",
    answer: "Yes, same-day truck booking is available in Bangalore. Call us at +91 93535 99399 for immediate truck availability. We have a large fleet to ensure prompt service."
  },
  {
    question: "Is insurance included in truck transport services?",
    answer: "Transit insurance is available for all truck transport services. We recommend insurance for valuable goods. Green Freight Carrier ensures safe handling and timely delivery of your cargo."
  }
];

const TruckTransportBangalorePage = () => {
  const serviceSchema = generateServiceSchema(
    "Truck Transport Services Bangalore",
    "Professional truck transport and rental services in Bangalore. All size trucks available for goods transport, house shifting, and commercial cargo.",
    ["Bangalore", "Karnataka", "North India"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Truck Transport Bangalore", url: "https://www.greenfreightcarrier.com/truck-transport-bangalore" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Truck Transport Services in Bangalore | Green Freight"
        description="Best Truck Transport Services in Bangalore. All size trucks for rent - Mini to 32ft. Goods transport, house shifting. Call +91 93535 99399 for booking."
        keywords="truck transport services bangalore, truck rental bangalore, goods transport bangalore, truck booking bangalore, mini truck bangalore, container truck bangalore"
        canonical="https://www.greenfreightcarrier.com/truck-transport-bangalore"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Truck Transport Bangalore</span>
          </nav>
          <h1 className="page-title">Truck Transport Services in Bangalore</h1>
          <p className="page-subtitle">All Size Trucks Available | Mini Truck to 32ft Container</p>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Truck Transport Services in Bangalore</h2>
              <p className="content-paragraph">
                Need reliable <strong>truck transport services in Bangalore</strong>? Green Freight Carrier offers a complete fleet of trucks for all your transportation needs. From mini trucks for small loads to 32ft containers for large shipments, we have the right vehicle for every requirement. Serving Bangalore since 1996, we are the trusted choice for goods transport across Karnataka and India.
              </p>
              <p className="content-paragraph">
                Whether you need truck rental for house shifting, commercial goods transport, or industrial cargo movement, our professional drivers and well-maintained vehicles ensure safe and timely delivery. We operate from Yeshwantpur with service coverage across all Bangalore areas and interstate routes.
              </p>

              <h3 className="content-subtitle">Our Truck Fleet in Bangalore</h3>
              <div className="truck-types-grid">
                <Card className="truck-type-card">
                  <CardContent className="p-4">
                    <Truck size={32} className="text-primary-green mb-2" />
                    <h4>Mini Trucks</h4>
                    <p>Tata Ace, Bolero Pickup</p>
                    <span className="capacity">500kg - 1 Ton</span>
                  </CardContent>
                </Card>
                <Card className="truck-type-card">
                  <CardContent className="p-4">
                    <Truck size={32} className="text-primary-green mb-2" />
                    <h4>Medium Trucks</h4>
                    <p>14ft, 17ft Trucks</p>
                    <span className="capacity">2 - 5 Tons</span>
                  </CardContent>
                </Card>
                <Card className="truck-type-card">
                  <CardContent className="p-4">
                    <Truck size={32} className="text-primary-green mb-2" />
                    <h4>Large Trucks</h4>
                    <p>20ft, 24ft Trucks</p>
                    <span className="capacity">7 - 15 Tons</span>
                  </CardContent>
                </Card>
                <Card className="truck-type-card">
                  <CardContent className="p-4">
                    <Truck size={32} className="text-primary-green mb-2" />
                    <h4>Containers</h4>
                    <p>32ft Container</p>
                    <span className="capacity">15 - 25 Tons</span>
                  </CardContent>
                </Card>
              </div>

              <h3 className="content-subtitle">Truck Transport Services We Offer</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Local Truck Transport</h4>
                    <p>Same-day delivery within Bangalore city limits</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Interstate Truck Transport</h4>
                    <p>Long-distance transport to Delhi, Mumbai, Chennai, and all major cities</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Commercial Goods Transport</h4>
                    <p>Industrial cargo, machinery, and bulk goods transportation</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>House Shifting Trucks</h4>
                    <p>Dedicated trucks for household goods with packing services</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Popular Truck Transport Routes from Bangalore</h3>
              <div className="areas-tags">
                <span className="area-tag">Bangalore to Delhi</span>
                <span className="area-tag">Bangalore to Mumbai</span>
                <span className="area-tag">Bangalore to Chennai</span>
                <span className="area-tag">Bangalore to Hyderabad</span>
                <span className="area-tag">Bangalore to Pune</span>
                <span className="area-tag">Bangalore to Kolkata</span>
                <span className="area-tag">Bangalore to Ahmedabad</span>
                <span className="area-tag">Bangalore to Jaipur</span>
              </div>

              <h3 className="content-subtitle">Why Choose Our Truck Transport Services?</h3>
              <ul className="benefits-list">
                <li><CheckCircle2 size={20} /> <strong>Complete Fleet:</strong> All truck sizes from mini to 32ft container</li>
                <li><CheckCircle2 size={20} /> <strong>GPS Tracking:</strong> Real-time tracking of your shipment</li>
                <li><CheckCircle2 size={20} /> <strong>Experienced Drivers:</strong> Professional and trained truck drivers</li>
                <li><CheckCircle2 size={20} /> <strong>Timely Delivery:</strong> Committed delivery schedules</li>
                <li><CheckCircle2 size={20} /> <strong>Insurance Available:</strong> Transit insurance for valuable goods</li>
                <li><CheckCircle2 size={20} /> <strong>Competitive Rates:</strong> Best truck rental prices in Bangalore</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Book a Truck Now</h3>
                  <p>Get instant truck availability and booking</p>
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
                    <li><Link to="/packers-movers-yeshwantpur"><Home size={16} /> Packers Movers Yeshwantpur</Link></li>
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
            <h2 className="section-title">Truck Rental Rates in Bangalore</h2>
            <p className="section-description">Affordable truck transport charges for local and outstation</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Mini Truck</h3>
                <div className="price">₹1,500 - ₹2,500</div>
                <p>Tata Ace / Bolero</p>
                <span className="trip-type">Per local trip</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>14ft Truck</h3>
                <div className="price">₹3,000 - ₹5,000</div>
                <p>Medium load</p>
                <span className="trip-type">Per local trip</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>20ft Truck</h3>
                <div className="price">₹5,000 - ₹8,000</div>
                <p>Large load</p>
                <span className="trip-type">Per local trip</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>32ft Container</h3>
                <div className="price">₹8,000+</div>
                <p>Heavy cargo</p>
                <span className="trip-type">Per local trip</span>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Rates vary based on distance, load weight, and route. Contact us for exact quotes.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about truck transport services in Bangalore</p>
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
            <h2 className="cta-title">Need Truck Transport in Bangalore?</h2>
            <p className="cta-text">Book your truck now. All sizes available for immediate dispatch.</p>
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

export default TruckTransportBangalorePage;
