import { useEffect } from 'react';

export const SEOHelmet = ({ 
  title, 
  description, 
  keywords, 
  ogTitle, 
  ogDescription, 
  ogImage,
  canonical,
  schemaData
}) => {
  useEffect(() => {
    // Set title
    document.title = title || 'Packers and Movers in Bangalore | Green Freight Carrier';

    // Set meta tags
    const metaTags = [
      { name: 'description', content: description || 'Green Freight Carrier - #1 Packers and Movers in Bangalore since 1996. House shifting, truck transport, bike & car transport services. Call +91 93535 99399' },
      { name: 'keywords', content: keywords || 'packers and movers bangalore, house shifting bangalore, truck transport bangalore, bike transport, car transport, goods transport' },
      { property: 'og:title', content: ogTitle || title },
      { property: 'og:description', content: ogDescription || description },
      { property: 'og:image', content: ogImage || 'https://images.unsplash.com/photo-1616432043562-3671ea2e5242' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_IN' },
      { property: 'og:site_name', content: 'Green Freight Carrier' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: ogTitle || title },
      { name: 'twitter:description', content: ogDescription || description },
      { name: 'geo.region', content: 'IN-KA' },
      { name: 'geo.placename', content: 'Bangalore' },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: 'Green Freight Carrier' }
    ];

    metaTags.forEach(tag => {
      const key = tag.name ? 'name' : 'property';
      const value = tag.name || tag.property;
      let element = document.querySelector(`meta[${key}="${value}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(key, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', tag.content);
    });

    // Set canonical URL
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }

    // Add Schema.org structured data
    if (schemaData) {
      // Remove existing schema scripts
      const existingSchemas = document.querySelectorAll('script[type="application/ld+json"]');
      existingSchemas.forEach(script => script.remove());

      // Add new schema scripts
      if (Array.isArray(schemaData)) {
        schemaData.forEach(schema => {
          const script = document.createElement('script');
          script.type = 'application/ld+json';
          script.text = JSON.stringify(schema);
          document.head.appendChild(script);
        });
      } else {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.text = JSON.stringify(schemaData);
        document.head.appendChild(script);
      }
    }
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonical, schemaData]);

  return null;
};

// Local Business Schema
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "name": "Green Freight Carrier",
  "image": "https://images.unsplash.com/photo-1616432043562-3671ea2e5242",
  "url": "https://www.greenfreightcarrier.com",
  "telephone": "+91-93535-99399",
  "email": "gfcmoverlogistics@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Industrial Suburb, 2nd Stage, Yeshwantpur",
    "addressLocality": "Bengaluru",
    "addressRegion": "Karnataka",
    "postalCode": "560022",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "13.0358",
    "longitude": "77.5530"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  },
  "sameAs": [
    "https://www.instagram.com/greenfreightcarrier"
  ],
  "priceRange": "$$",
  "areaServed": [
    {
      "@type": "City",
      "name": "Bangalore"
    },
    {
      "@type": "State",
      "name": "Karnataka"
    },
    {
      "@type": "Country",
      "name": "India"
    }
  ],
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": "13.0358",
      "longitude": "77.5530"
    },
    "geoRadius": "500"
  },
  "foundingDate": "1996",
  "founder": {
    "@type": "Person",
    "name": "Manu Dev Thakur"
  },
  "description": "Green Freight Carrier is a trusted packers and movers company in Bangalore since 1996. We offer house shifting, truck transport, bike transport, car transport, and goods transport services across Bangalore, Yeshwantpur, Peenya, and North India."
};

// FAQ Schema Generator
export const generateFAQSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

// Service Schema Generator
export const generateServiceSchema = (serviceName, serviceDescription, serviceArea) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": serviceName,
  "provider": {
    "@type": "MovingCompany",
    "name": "Green Freight Carrier",
    "telephone": "+91-93535-99399",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bengaluru",
      "addressRegion": "Karnataka",
      "addressCountry": "IN"
    }
  },
  "areaServed": serviceArea || ["Bangalore", "Karnataka", "North India"],
  "description": serviceDescription
});

// Breadcrumb Schema Generator
export const generateBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url
  }))
});
