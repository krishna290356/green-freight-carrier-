/**
 * Google Analytics & Google Ads Event Tracking Utility
 * Google Tag ID: GT-TB6FNZR2
 * Google Ads ID: AW-18226652715
 */

// Check if gtag is available
const isGtagAvailable = () => {
  return typeof window !== 'undefined' && typeof window.gtag === 'function';
};

/**
 * Track WhatsApp button click
 * @param {string} source - Where the click originated (e.g., 'floating_button', 'contact_page')
 */
export const trackWhatsAppClick = (source = 'unknown') => {
  if (isGtagAvailable()) {
    // GA4 Event
    window.gtag('event', 'whatsapp_click', {
      event_category: 'engagement',
      event_label: source,
      value: 1
    });
    
    // Google Ads Conversion Event
    window.gtag('event', 'conversion', {
      send_to: 'AW-18226652715/whatsapp_click',
      event_category: 'lead',
      event_label: source
    });
    
    console.log('[Analytics] WhatsApp click tracked:', source);
  }
};

/**
 * Track Phone call button click
 * @param {string} source - Where the click originated
 * @param {string} phoneNumber - The phone number clicked
 */
export const trackPhoneClick = (source = 'unknown', phoneNumber = '') => {
  if (isGtagAvailable()) {
    // GA4 Event
    window.gtag('event', 'phone_click', {
      event_category: 'engagement',
      event_label: source,
      phone_number: phoneNumber,
      value: 1
    });
    
    // Google Ads Conversion Event
    window.gtag('event', 'conversion', {
      send_to: 'AW-18226652715/phone_click',
      event_category: 'lead',
      event_label: source
    });
    
    console.log('[Analytics] Phone click tracked:', source, phoneNumber);
  }
};

/**
 * Track Quote form submission
 * @param {object} formData - The form data submitted
 */
export const trackQuoteFormSubmit = (formData = {}) => {
  if (isGtagAvailable()) {
    // GA4 Event
    window.gtag('event', 'quote_form_submit', {
      event_category: 'lead_generation',
      event_label: formData.service || 'general',
      from_location: formData.fromLocation || '',
      to_location: formData.toLocation || '',
      value: 1
    });
    
    // Google Ads Conversion Event
    window.gtag('event', 'conversion', {
      send_to: 'AW-18226652715/quote_form_submit',
      event_category: 'lead',
      event_label: formData.service || 'general'
    });
    
    console.log('[Analytics] Quote form submission tracked:', formData.service);
  }
};

/**
 * Track Contact form submission
 * @param {object} formData - The form data submitted
 */
export const trackContactFormSubmit = (formData = {}) => {
  if (isGtagAvailable()) {
    // GA4 Event
    window.gtag('event', 'contact_form_submit', {
      event_category: 'lead_generation',
      event_label: 'contact_page',
      service_type: formData.service || 'general',
      value: 1
    });
    
    // Google Ads Conversion Event
    window.gtag('event', 'conversion', {
      send_to: 'AW-18226652715/contact_form_submit',
      event_category: 'lead',
      event_label: 'contact_page'
    });
    
    console.log('[Analytics] Contact form submission tracked');
  }
};

/**
 * Track page view (for SPA navigation)
 * @param {string} pagePath - The page path
 * @param {string} pageTitle - The page title
 */
export const trackPageView = (pagePath, pageTitle) => {
  if (isGtagAvailable()) {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle
    });
  }
};

/**
 * Track generic event
 * @param {string} eventName - The event name
 * @param {object} params - Event parameters
 */
export const trackEvent = (eventName, params = {}) => {
  if (isGtagAvailable()) {
    window.gtag('event', eventName, params);
  }
};

export default {
  trackWhatsAppClick,
  trackPhoneClick,
  trackQuoteFormSubmit,
  trackContactFormSubmit,
  trackPageView,
  trackEvent
};
