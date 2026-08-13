import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHelmet, localBusinessSchema, generateFAQSchema, generateServiceSchema, generateBreadcrumbSchema } from '../components/SEOHelmet';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, CheckCircle2, Truck, Package, Home, Shield, Clock, IndianRupee } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';

const pageFaqs = [
  {
    question: "What are goods transport charges in Bangalore?",
    answer: "Goods transport charges in Bangalore depend on weight, volume, and destination. Local delivery starts from ₹1,500 for mini trucks. Interstate rates vary: Delhi ₹15-25/kg, Mumbai ₹12-20/kg, Chennai ₹8-15/kg. Contact Green Freight Carrier for exact quotes based on your shipment."
  },
  {
    question: "Which goods transport company is best in Bangalore?",
    answer: "Green Freight Carrier is one of the most trusted goods transport companies in Bangalore with 25+ years experience. Based in Yeshwantpur, we offer reliable transportation for commercial goods, industrial cargo, and household items across India."
  },
  {
    question: "Do you provide goods transport to North India?",
    answer: "Yes, we specialize in goods transport from Bangalore to North India including Delhi, UP, Punjab, Rajasthan, and other states. We have regular routes and competitive rates for North India destinations."
  },
  {
    question: "What types of goods do you transport?",
    answer: "We transport all types of goods including household items, commercial cargo, industrial machinery, electronics, furniture, textiles, FMCG products, and more. We handle both FTL (Full Truck Load) and LTL (Less Than Truck Load) shipments."
  },
  {
    question: "Is insurance available for goods transport?",
    answer: "Yes, transit insurance is available for all goods transport shipments. We recommend insurance for valuable cargo. Green Freight Carrier ensures safe handling and provides complete documentation for your shipment."
  }
];

const GoodsTransportBangalorePage = () => {
  const serviceSchema = generateServiceSchema(
    "Goods Transport Services Bangalore",
    "Professional goods transport services in Bangalore. Commercial cargo, industrial goods, and household items transportation across India.",
    ["Bangalore", "Karnataka", "North India", "India"]
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://www.greenfreightcarrier.com/" },
    { name: "Goods Transport Bangalore", url: "https://www.greenfreightcarrier.com/goods-transport-bangalore" }
  ]);

  const schemaData = [localBusinessSchema, serviceSchema, breadcrumbSchema, generateFAQSchema(pageFaqs)];

  return (
    <>
      <SEOHelmet
        title="Goods Transport in Bangalore | Commercial Cargo Services"
        description="Reliable Goods Transport Services in Bangalore. Commercial cargo, industrial goods transport to North India & all cities. Call +91 93535 99399 for rates."
        keywords="goods transport bangalore, commercial goods transport, cargo transport bangalore, logistics services bangalore, freight transport, goods carrier bangalore"
        canonical="https://www.greenfreightcarrier.com/goods-transport-bangalore"
        schemaData={schemaData}
      />

      {/* Hero Section */}
      <div className="page-header">
        <div className="container-custom">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Goods Transport Bangalore</span>
          </nav>
          <h1 className="page-title">Goods Transport Services in Bangalore</h1>
          <p className="page-subtitle">Reliable Commercial Cargo & Freight Transportation</p>
        </div>
      </div>

      {/* Introduction Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="content-grid">
            <div className="content-main">
              <h2 className="content-title">Best Goods Transport Services in Bangalore</h2>
              <p className="content-paragraph">
                Looking for reliable <strong>goods transport in Bangalore</strong>? Green Freight Carrier provides comprehensive freight and cargo transportation services for businesses and individuals. From small parcels to full truck loads, we handle all types of commercial goods transport with professional care and timely delivery.
              </p>
              <p className="content-paragraph">
                With 25+ years of logistics experience and a strong network across India, we offer cost-effective goods transport solutions from Bangalore to all major cities including Delhi, Mumbai, Chennai, Hyderabad, and North India. Our fleet of well-maintained trucks and experienced drivers ensure your cargo reaches safely and on time.
              </p>

              <h3 className="content-subtitle">Our Goods Transport Services</h3>
              <div className="services-list">
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Full Truck Load (FTL)</h4>
                    <p>Dedicated trucks for large volume shipments with faster delivery</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Less Than Truck Load (LTL)</h4>
                    <p>Part load services for smaller shipments at economical rates</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Express Cargo Delivery</h4>
                    <p>Time-critical shipments with priority handling and delivery</p>
                  </div>
                </div>
                <div className="service-item">
                  <CheckCircle2 className="text-primary-green" size={24} />
                  <div>
                    <h4>Warehousing & Distribution</h4>
                    <p>Storage facilities and last-mile delivery solutions</p>
                  </div>
                </div>
              </div>

              <h3 className="content-subtitle">Types of Goods We Transport</h3>
              <div className="goods-types-grid">
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Commercial Goods</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Industrial Machinery</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Electronics & Appliances</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Furniture & Fixtures</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>FMCG Products</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Textiles & Garments</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Pharmaceutical Goods</span>
                </div>
                <div className="goods-type">
                  <Package size={24} className="text-primary-green" />
                  <span>Construction Materials</span>
                </div>
              </div>

              <h3 className="content-subtitle">Popular Goods Transport Routes from Bangalore</h3>
              <div className="areas-tags">
                <span className="area-tag">Bangalore to Delhi</span>
                <span className="area-tag">Bangalore to Mumbai</span>
                <span className="area-tag">Bangalore to Chennai</span>
                <span className="area-tag">Bangalore to Hyderabad</span>
                <span className="area-tag">Bangalore to Kolkata</span>
                <span className="area-tag">Bangalore to Pune</span>
                <span className="area-tag">Bangalore to Ahmedabad</span>
                <span className="area-tag">Bangalore to Jaipur</span>
                <span className="area-tag">Bangalore to Lucknow</span>
                <span className="area-tag">Bangalore to Chandigarh</span>
              </div>

              <h3 className="content-subtitle">Why Choose Green Freight for Goods Transport?</h3>
              <ul className="benefits-list">
                <li><Truck size={20} /> <strong>All Truck Sizes:</strong> Mini trucks to 32ft containers available</li>
                <li><Shield size={20} /> <strong>Safe Handling:</strong> Professional loading, securing, and unloading</li>
                <li><Clock size={20} /> <strong>Timely Delivery:</strong> Committed transit times and schedules</li>
                <li><IndianRupee size={20} /> <strong>Competitive Rates:</strong> Best goods transport prices in Bangalore</li>
                <li><CheckCircle2 size={20} /> <strong>Pan India Network:</strong> Coverage to all major cities and towns</li>
                <li><CheckCircle2 size={20} /> <strong>Insurance Available:</strong> Transit insurance for valuable cargo</li>
              </ul>
            </div>

            <div className="content-sidebar">
              <Card className="contact-card">
                <CardContent className="contact-card-content">
                  <h3>Get Transport Quote</h3>
                  <p>Reliable goods transport from Bangalore</p>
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
                    <li><Link to="/truck-transport-bangalore"><Truck size={16} /> Truck Transport</Link></li>
                    <li><Link to="/packers-movers-yeshwantpur"><Home size={16} /> Packers Movers</Link></li>
                    <li><Link to="/bike-transport-bangalore"><Package size={16} /> Bike Transport</Link></li>
                    <li><Link to="/car-transport-bangalore"><Package size={16} /> Car Transport</Link></li>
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
            <h2 className="section-title">Goods Transport Rates from Bangalore</h2>
            <p className="section-description">Competitive rates for reliable cargo transportation</p>
          </div>
          <div className="pricing-grid-4">
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>Within Karnataka</h3>
                <div className="price">₹4 - ₹8/kg</div>
                <p>Mysore, Mangalore, Hubli</p>
                <span className="trip-type">1-2 days transit</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>South India</h3>
                <div className="price">₹6 - ₹12/kg</div>
                <p>Chennai, Hyderabad, Kerala</p>
                <span className="trip-type">2-4 days transit</span>
              </CardContent>
            </Card>
            <Card className="pricing-card featured">
              <CardContent className="pricing-content">
                <h3>West India</h3>
                <div className="price">₹10 - ₹18/kg</div>
                <p>Mumbai, Pune, Gujarat</p>
                <span className="trip-type">4-6 days transit</span>
              </CardContent>
            </Card>
            <Card className="pricing-card">
              <CardContent className="pricing-content">
                <h3>North India</h3>
                <div className="price">₹12 - ₹22/kg</div>
                <p>Delhi, UP, Punjab, Rajasthan</p>
                <span className="trip-type">6-8 days transit</span>
              </CardContent>
            </Card>
          </div>
          <p className="pricing-note">*Rates vary based on goods type, weight, volume, and exact destination. Minimum charges apply. Contact us for accurate quotes.</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-description">Common questions about goods transport services</p>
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
            <h2 className="cta-title">Need Goods Transport from Bangalore?</h2>
            <p className="cta-text">Get instant quote for reliable cargo transportation to any destination.</p>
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

export default GoodsTransportBangalorePage;
