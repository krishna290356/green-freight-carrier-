import React, { useState } from 'react';
import { SEOHelmet } from '../components/SEOHelmet';
import { companyInfo } from '../data/mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { trackContactFormSubmit, trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    fromLocation: '',
    toLocation: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Track form submission
    trackContactFormSubmit(formData);
    // Mock submission - will be connected to backend later
    console.log('Form submitted:', formData);
    toast.success('Thank you! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      fromLocation: '',
      toLocation: '',
      message: ''
    });
  };

  const handleWhatsAppClick = () => {
    trackWhatsAppClick('contact_page');
    window.open(`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, '')}`, '_blank');
  };

  const handlePhoneClick = () => {
    trackPhoneClick('contact_page', companyInfo.phone);
  };

  return (
    <>
      <SEOHelmet
        title="Contact Us - Green Freight Carrier | Logistics Services in Yeshwantpur"
        description="Contact Green Freight Carrier for logistics and transportation services in Bangalore. Call +91 93535 99399 or email gfcmoverlogistics@gmail.com. Get free quote today!"
        keywords="contact logistics company yeshwantpur, green freight carrier contact, moving quote bangalore, house shifting enquiry"
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-subtitle">Get in Touch for Reliable Logistics and Transportation Services</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="contact-layout">
            <div className="contact-form-section">
              <h2 className="form-title">Request a Free Quote</h2>
              <p className="form-description">
                Fill out the form below and we'll get back to you with the best rates for your moving needs
              </p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Required *</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="house-shifting">House Shifting</option>
                    <option value="office-shifting">Office Shifting</option>
                    <option value="vehicle-transport">Vehicle Transport</option>
                    <option value="truck-rental">Truck Rental</option>
                    <option value="commercial-goods">Commercial Goods Transport</option>
                    <option value="pan-india">Pan India Transportation</option>
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fromLocation">From Location *</label>
                    <Input
                      id="fromLocation"
                      name="fromLocation"
                      value={formData.fromLocation}
                      onChange={handleChange}
                      placeholder="Current location"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="toLocation">To Location *</label>
                    <Input
                      id="toLocation"
                      name="toLocation"
                      value={formData.toLocation}
                      onChange={handleChange}
                      placeholder="Destination"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Additional Details</label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your requirements..."
                    rows={4}
                  />
                </div>

                <Button type="submit" size="lg" className="btn-primary w-full">
                  Submit Enquiry
                </Button>
              </form>
            </div>

            <div className="contact-info-section">
              <Card className="contact-info-card">
                <CardContent className="contact-info-content">
                  <h3 className="contact-info-title">Contact Information</h3>
                  
                  <div className="contact-info-item">
                    <div className="contact-info-icon">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4>Office Address</h4>
                      <p>{companyInfo.address}</p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-info-icon">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4>Phone Number</h4>
                      <p><a href={`tel:${companyInfo.phone}`} onClick={handlePhoneClick}>{companyInfo.phone}</a></p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-info-icon">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4>Email Address</h4>
                      <p><a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></p>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <div className="contact-info-icon">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4>Working Hours</h4>
                      <p>24/7 Available</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="contact-info-card mt-6">
                <CardContent className="contact-info-content">
                  <h3 className="contact-info-title">Quick Response</h3>
                  <p className="text-muted-foreground mb-4">
                    Get instant quotes via WhatsApp or call us directly for urgent requirements
                  </p>
                  <div className="quick-contact-buttons">
                    <Button 
                      className="btn-whatsapp" 
                      onClick={handleWhatsAppClick}
                    >
                      WhatsApp Now
                    </Button>
                    <Button 
                      className="btn-call" 
                      asChild
                    >
                      <a href={`tel:${companyInfo.phone}`} onClick={handlePhoneClick}>Call Now</a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light">
        <div className="container-custom">
          <div className="section-header">
            <h2 className="section-title">Find Us on Map</h2>
            <p className="section-description">
              Green Freight Carrier - Yeshwantpur, Bangalore
            </p>
          </div>
          <div className="map-container">
            <iframe
              src={companyInfo.mapEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Green Freight Carrier Location"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
