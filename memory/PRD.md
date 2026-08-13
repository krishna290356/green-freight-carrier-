# Green Freight Carrier - Product Requirements Document

## Original Problem Statement
Create a complete professional, SEO-optimized multi-page website for Green Freight Carrier (logistics company) with dark green & white theme, comprehensive services showcase, SEO keyword implementation, and multiple pages including Home, About, Services, Privacy Policy, Terms & Conditions, Sub Company (GFC Packers), Blog, and Contact.

## Company Information
- **Name:** Green Freight Carrier
- **Established:** Since 1996
- **Theme Colors:** Dark Green (#1a5f3f) & White
- **Location:** Industrial Suburb, 2nd Stage, Yeshwantpur, Bengaluru, Karnataka – 560022
- **Phone:** +91 93535 99399
- **Email:** gfcmoverlogistics@gmail.com
- **Instagram:** https://www.instagram.com/gfc.logistics/

## User Personas
1. **Home Movers**: Individuals/families looking for house shifting services in Bangalore
2. **Business Owners**: Companies needing office relocation or commercial goods transport
3. **Vehicle Owners**: People requiring car/bike transportation services
4. **Local Businesses**: Companies searching for truck rental and logistics services

## Core Requirements (Static)

### Pages Implemented
1. **Home Page**: Hero section, services, truck sizes, testimonials, FAQ, CTA sections
2. **About Us**: Company history, mission, commitment
3. **Services**: Detailed service listings, truck sizes, service areas
4. **Contact**: Contact form (mock), contact info, Google Maps
5. **GFC Packers & Movers**: Sub-company page with packing services
6. **Blog**: Blog listing and detail pages
7. **Privacy Policy**: Complete privacy policy
8. **Terms & Conditions**: Complete T&C

### SEO Implementation
- Meta titles and descriptions for all pages
- Strategic keyword placement across content
- Header tags (H1, H2, H3) with keywords
- Image alt text optimization
- Schema markup ready
- SEO-optimized URLs

### Technical Features
- React frontend with React Router
- Shadcn UI components
- Responsive design (mobile, tablet, desktop)
- WhatsApp and Call floating buttons
- Sticky header with navigation
- Smooth animations and transitions
- Toast notifications (Sonner)

## What's Been Implemented (December 10, 2024)

### Frontend (COMPLETED - Mock Data)
✅ Complete multi-page website structure
✅ Header with contact info and navigation
✅ Footer with quick links, services, contact, popular routes
✅ Home page with hero, services, trucks, testimonials, FAQ, CTA
✅ About page with company info and sidebar
✅ Services page with detailed service cards and truck sizes
✅ Contact page with form (mock submission), contact info, map embed
✅ GFC Packers page with packing services details
✅ Blog listing and detail pages
✅ Privacy Policy page
✅ Terms & Conditions page
✅ Floating WhatsApp and Call buttons
✅ SEO meta tags implementation
✅ Client slideshow (Oberoi, Taj Hotel, Discovery Interiors, Reliance, Birla, Baptist Hospital)
✅ Responsive design
✅ Professional styling with dark green theme

### Design Implementation
- Dark green primary color (#1a5f3f)
- Gold accent color (#d4af37)
- Clean, modern design
- Hover effects and transitions
- Card-based layouts
- Professional typography

## Prioritized Backlog

### P0 Features (Backend Implementation - Next Phase)
- [ ] MongoDB models for contact inquiries and blog posts
- [ ] Contact form email notification system
- [ ] Blog CMS (Create, Read, Update, Delete posts)
- [ ] Admin authentication for blog management
- [ ] Form validation and error handling
- [ ] Email service integration (SendGrid/NodeMailer)

### P1 Features (Enhancements)
- [ ] Quote calculator based on distance and truck size
- [ ] Real-time tracking simulation
- [ ] Customer testimonials submission form
- [ ] Newsletter subscription
- [ ] Search functionality for blog
- [ ] Service booking system
- [ ] Payment integration

### P2 Features (Nice to Have)
- [ ] Multi-language support (Kannada, Hindi)
- [ ] Live chat support
- [ ] Price comparison calculator
- [ ] Customer portal for tracking shipments
- [ ] Reviews and ratings system
- [ ] Image gallery for completed moves

## Next Tasks List
1. **Backend Development**: Implement MongoDB models, APIs, and email service
2. **Testing**: Call testing_agent_v3 after backend implementation
3. **Blog CMS**: Build complete blog management system
4. **Form Integration**: Connect contact forms to backend
5. **SEO Optimization**: Add structured data/schema markup
6. **Performance**: Optimize images and loading speed

## API Contracts (To Be Implemented)

### Contact Form API
```
POST /api/contact
Body: { name, email, phone, service, fromLocation, toLocation, message }
Response: { success: boolean, message: string }
```

### Blog APIs
```
GET /api/blog - Get all blog posts
GET /api/blog/:slug - Get single blog post
POST /api/blog - Create new blog post (admin)
PUT /api/blog/:id - Update blog post (admin)
DELETE /api/blog/:id - Delete blog post (admin)
```

### Quote Request API
```
POST /api/quote
Body: { name, phone, email, serviceType, details }
Response: { success: boolean, quoteId: string }
```

## Technical Stack
- **Frontend**: React 19, React Router, Shadcn UI, Tailwind CSS
- **Backend**: FastAPI, Python (to be implemented)
- **Database**: MongoDB
- **Styling**: Tailwind CSS with custom theme
- **Icons**: Lucide React
- **Notifications**: Sonner
