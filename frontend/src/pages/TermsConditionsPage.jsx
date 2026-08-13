import React from 'react';
import { SEOHelmet } from '../components/SEOHelmet';

const TermsConditionsPage = () => {
  return (
    <>
      <SEOHelmet
        title="Terms and Conditions - Green Freight Carrier"
        description="Terms and Conditions for using Green Freight Carrier packers and movers services in Bangalore."
        canonical={window.location.href}
      />

      <div className="page-header">
        <div className="container-custom">
          <h1 className="page-title">Terms and Conditions</h1>
          <p className="page-subtitle">Last updated: December 2024</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-custom">
          <div className="legal-content">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the services of Green Freight Carrier, you agree to be bound by these Terms and 
              Conditions. If you do not agree with any part of these terms, please do not use our services.
            </p>

            <h2>2. Services Provided</h2>
            <p>
              Green Freight Carrier provides logistics and transportation services including but not limited to:
            </p>
            <ul>
              <li>House shifting and home relocation</li>
              <li>Office shifting and corporate relocation</li>
              <li>Vehicle transportation (car and bike shifting)</li>
              <li>Commercial goods transport</li>
              <li>Truck rental services</li>
              <li>Pan India transportation services</li>
            </ul>

            <h2>3. Booking and Quotations</h2>
            <p>
              All quotations provided are estimates based on information supplied by the customer. Final charges may vary 
              based on actual volume, weight, distance, and additional services required. A written quotation does not 
              constitute a binding contract until confirmed by both parties.
            </p>

            <h2>4. Payment Terms</h2>
            <ul>
              <li>Advance payment may be required to confirm booking</li>
              <li>Full payment is due before or upon delivery of goods</li>
              <li>Payment can be made via cash, bank transfer, or online payment methods</li>
              <li>Invoices must be settled within the agreed timeframe</li>
              <li>Late payment may result in storage charges or service delays</li>
            </ul>

            <h2>5. Customer Responsibilities</h2>
            <p>The customer agrees to:</p>
            <ul>
              <li>Provide accurate information about items to be moved</li>
              <li>Declare any fragile, valuable, or hazardous items</li>
              <li>Ensure proper packing of personal belongings if self-packing</li>
              <li>Be present or have an authorized representative during pickup and delivery</li>
              <li>Provide necessary access and parking at both locations</li>
              <li>Obtain necessary permissions for moving in/out from building management</li>
            </ul>

            <h2>6. Prohibited Items</h2>
            <p>Green Freight Carrier will not transport:</p>
            <ul>
              <li>Hazardous materials, explosives, or flammable substances</li>
              <li>Illegal items, drugs, or contraband</li>
              <li>Perishable food items</li>
              <li>Live plants (unless specifically agreed)</li>
              <li>Currency, securities, or valuable documents (unless declared and insured)</li>
              <li>Items prohibited by law</li>
            </ul>

            <h2>7. Insurance and Liability</h2>
            <ul>
              <li>Basic transit insurance is included in our services</li>
              <li>Additional insurance coverage is available at extra cost</li>
              <li>Customers must declare high-value items for proper insurance coverage</li>
              <li>Green Freight Carrier is not liable for damage to improperly packed items</li>
              <li>Claims for damage or loss must be reported within 24-48 hours of delivery</li>
              <li>Liability is limited to the declared value or invoice value of goods</li>
            </ul>

            <h2>8. Delays and Cancellations</h2>
            <p><strong>By Green Freight Carrier:</strong></p>
            <ul>
              <li>We strive for timely service but are not liable for delays due to circumstances beyond our control 
              (weather, traffic, strikes, natural disasters)</li>
              <li>Customers will be notified of any significant delays</li>
            </ul>
            <p><strong>By Customer:</strong></p>
            <ul>
              <li>Cancellations must be made at least 24 hours before scheduled pickup</li>
              <li>Cancellation charges may apply based on timing and preparation done</li>
              <li>Rescheduling is subject to availability and may incur additional charges</li>
            </ul>

            <h2>9. Storage</h2>
            <ul>
              <li>If delivery cannot be completed as scheduled, goods may be stored at customer's expense</li>
              <li>Storage charges will be applied per day or as agreed</li>
              <li>Green Freight Carrier is not responsible for deterioration of goods during storage</li>
            </ul>

            <h2>10. Damage and Claims</h2>
            <ul>
              <li>Any visible damage must be noted on the delivery receipt at time of delivery</li>
              <li>Claims must be submitted in writing within 7 days of delivery</li>
              <li>Photos or evidence of damage must be provided</li>
              <li>Claims will be processed as per insurance policy terms</li>
            </ul>

            <h2>11. Force Majeure</h2>
            <p>
              Green Freight Carrier shall not be liable for failure to perform services due to circumstances beyond 
              reasonable control including natural disasters, strikes, riots, wars, government actions, pandemics, or 
              other force majeure events.
            </p>

            <h2>12. Jurisdiction and Dispute Resolution</h2>
            <ul>
              <li>These terms are governed by the laws of India</li>
              <li>Any disputes shall be subject to the exclusive jurisdiction of courts in Bangalore, Karnataka</li>
              <li>Parties agree to attempt resolution through negotiation before legal action</li>
            </ul>

            <h2>13. Limitation of Liability</h2>
            <p>
              Green Freight Carrier's liability is limited to the actual value of goods or service charges paid, whichever 
              is lower, unless higher value is declared and insured separately.
            </p>

            <h2>14. Privacy and Data Protection</h2>
            <p>
              Customer information is handled as per our Privacy Policy. By using our services, you consent to our 
              collection and use of information as described in the Privacy Policy.
            </p>

            <h2>15. Modifications to Terms</h2>
            <p>
              Green Freight Carrier reserves the right to modify these Terms and Conditions at any time. Updated terms 
              will be posted on our website with the revision date.
            </p>

            <h2>16. Contact Information</h2>
            <p>For questions about these Terms and Conditions, contact us:</p>
            <ul>
              <li><strong>Company:</strong> Green Freight Carrier</li>
              <li><strong>Email:</strong> gfcmoverlogistics@gmail.com</li>
              <li><strong>Phone:</strong> +91 93535 99399</li>
              <li><strong>Address:</strong> Industrial Suburb, 2nd Stage, Yeshwantpur, Bengaluru, Karnataka – 560022</li>
            </ul>

            <h2>17. Acknowledgment</h2>
            <p>
              By booking our services, you acknowledge that you have read, understood, and agree to be bound by these 
              Terms and Conditions.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsConditionsPage;
