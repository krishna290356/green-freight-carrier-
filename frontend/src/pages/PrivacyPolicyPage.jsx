import React from 'react';
import { SEOHelmet } from '../components/SEOHelmet';

const PrivacyPolicyPage = () => {
  return (
    <>
      <SEOHelmet
        title="Privacy Policy - Green Freight Carrier"
        description="Privacy Policy for Green Freight Carrier - Learn how we collect, use, and protect your personal information."
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-subtitle">Last updated: December 2024</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="legal-content">
            <h2>1. Introduction</h2>
            <p>
              Welcome to Green Freight Carrier ("we," "us," or "our"). We are committed to protecting your personal 
              information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and 
              safeguard your information when you use our services or visit our website.
            </p>

            <h2>2. Information We Collect</h2>
            <p>We collect personal information that you voluntarily provide to us when you:</p>
            <ul>
              <li>Request a quote or inquiry about our services</li>
              <li>Book our packers and movers services</li>
              <li>Contact us via phone, email, or contact form</li>
              <li>Subscribe to our newsletter or updates</li>
            </ul>
            <p>The personal information we collect may include:</p>
            <ul>
              <li>Name and contact information (phone number, email address)</li>
              <li>Pickup and delivery addresses</li>
              <li>Details about items to be moved</li>
              <li>Payment information</li>
              <li>Any other information you choose to provide</li>
            </ul>

            <h2>3. How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul>
              <li>To provide and manage our logistics and moving services</li>
              <li>To process your service requests and transactions</li>
              <li>To communicate with you about your booking and service updates</li>
              <li>To send you quotes, invoices, and receipts</li>
              <li>To improve our services and customer experience</li>
              <li>To comply with legal obligations</li>
              <li>To send promotional materials (only with your consent)</li>
            </ul>

            <h2>4. Information Sharing and Disclosure</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
            <ul>
              <li><strong>Service Providers:</strong> Third-party vendors who assist us in operating our business</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, sale, or acquisition</li>
            </ul>

            <h2>5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over 
              the Internet is 100% secure, and we cannot guarantee absolute security.
            </p>

            <h2>6. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this 
              Privacy Policy, unless a longer retention period is required by law.
            </p>

            <h2>7. Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Object to processing of your personal information</li>
              <li>Withdraw consent at any time</li>
            </ul>

            <h2>8. Cookies and Tracking Technologies</h2>
            <p>
              Our website may use cookies and similar tracking technologies to enhance user experience, analyze website 
              traffic, and understand user preferences. You can control cookie settings through your browser.
            </p>

            <h2>9. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or 
              content of these external sites. We encourage you to review their privacy policies.
            </p>

            <h2>10. Children's Privacy</h2>
            <p>
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal 
              information from children.
            </p>

            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be indicated by the "Last 
              updated" date at the top of this policy. We encourage you to review this policy periodically.
            </p>

            <h2>12. Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy, please contact us:</p>
            <ul>
              <li><strong>Email:</strong> gfcmoverlogistics@gmail.com</li>
              <li><strong>Phone:</strong> +91 93535 99399</li>
              <li><strong>Address:</strong> Industrial Suburb, 2nd Stage, Yeshwantpur, Bengaluru, Karnataka – 560022</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicyPage;
