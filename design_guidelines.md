# Design Guidelines for Ambiance Beauty Salon

## Design Approach
**Reference-Based Luxury Beauty Aesthetic**
Drawing inspiration from premium beauty and spa websites like Glossier, Aesop, and high-end salon portfolios. The design emphasizes sophisticated minimalism with strategic visual impact - creating a calming, trust-building experience that naturally guides users toward booking.

## Core Design Principles
1. **Luxurious Restraint**: Generous whitespace, refined typography, and strategic imagery placement
2. **Effortless Booking Flow**: Clear visual hierarchy guiding users from discovery to appointment
3. **Sensory Calm**: Soft edges, smooth transitions, breathing room between elements
4. **Instagram-Ready**: Every section designed to screenshot beautifully for portfolio showcase

## Typography System
**Primary Font**: Playfair Display (serif) - for headers, brand name, section titles
**Secondary Font**: Montserrat (sans-serif) - for body text, buttons, UI elements

**Hierarchy**:
- Hero headline: text-5xl md:text-7xl, font-light, tracking-tight
- Section titles: text-4xl md:text-5xl, font-light
- Service names: text-2xl md:text-3xl, font-normal
- Body text: text-base md:text-lg, font-light, leading-relaxed
- Button text: text-sm uppercase tracking-wider, font-medium

## Layout & Spacing System
**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 20, 24, 32 for consistency
- Section padding: py-20 md:py-32
- Container max-width: max-w-7xl
- Content max-width: max-w-4xl
- Grid gaps: gap-8 md:gap-12
- Card padding: p-8 md:p-12

**Grid System**: 
- Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Testimonials: grid-cols-1 md:grid-cols-3
- Booking flow: Single column max-w-2xl centered

## Page Structure (7 Sections)

### 1. Hero Section (100vh)
Large, elegant hero with luxury salon imagery showing the serene interior
- Full-width background image (soft, professional salon environment)
- Centered content overlay with blurred background for text/CTA
- Main headline: "Ambiance Beauty Salon"
- Subheadline: "Where Luxury Meets Tranquility"
- Primary CTA: "Book Your Experience" (large button with backdrop-blur)
- Subtle scroll indicator at bottom

### 2. Introduction Section
Single column centered content (max-w-3xl)
- Elegant introductory paragraph about the salon's philosophy
- Image: Professional photo of salon space or signature treatment
- Text overlay statistics: "10+ Years Excellence" | "5,000+ Happy Clients" | "Expert Stylists"

### 3. Services Showcase
Four-column grid on desktop, single column on mobile
Each service card includes:
- High-quality service image (hair wash, styling, treatment, coloring in action)
- Service name as heading
- Brief 2-3 line description
- "From $XX" pricing hint
- Rounded corners (rounded-2xl), subtle hover lift effect

### 4. Booking System Section
The centerpiece - streamlined booking flow
**Step 1: Service Selection**
- Large service cards (2-column on tablet, single on mobile)
- Each card shows service icon, name, duration, starting price
- Selected state with elegant border treatment

**Step 2: Date & Time Picker**
- Calendar interface (elegant, minimal design)
- Available time slots shown as pills/buttons
- Clear selected state

**Step 3: Contact Form**
- Name, Email, Phone fields
- Special requests textarea
- "Confirm Booking" CTA button
- All inputs with elegant styling: rounded-lg, generous padding (p-4)

### 5. Client Testimonials
Three-column grid of testimonial cards
- Client photo (circular, subtle border)
- 5-star rating display
- Testimonial quote (italic, serif font)
- Client name and treatment received
- Cards with subtle shadow, rounded-xl

### 6. Instagram Gallery
"Follow Our Transformations" section
- 6-image grid (3 columns desktop, 2 tablet, 1 mobile)
- Square images showcasing before/afters, salon atmosphere, happy clients
- Instagram handle prominently displayed
- "Follow Us" CTA button

### 7. Footer
Comprehensive footer with:
- Salon name and tagline
- Business hours prominently displayed
- Address and contact information
- Quick links: Services, Booking, About, Contact
- Social media icons (Instagram, Facebook, Pinterest)
- Newsletter signup: "Join Our Beauty Community" with email input
- Copyright and legal links

## Component Library

**Buttons**:
- Primary: Large padding (px-8 py-4), rounded-full, uppercase text
- Secondary: Outlined version with transparent background
- All buttons use backdrop-blur-sm when on images

**Cards**:
- Rounded corners: rounded-2xl
- Padding: p-8 md:p-12
- Subtle shadows on hover: transition-shadow duration-300

**Form Inputs**:
- Generous padding: p-4
- Rounded: rounded-lg
- Border: border with elegant treatment
- Focus states: ring-2 with smooth transition

**Images**:
- All images: object-cover with rounded corners
- Aspect ratios: aspect-square for service cards, aspect-video for hero
- Lazy loading for performance

## Images Required
1. **Hero**: Luxurious salon interior - serene, well-lit space with styling chairs
2. **Services** (4 images): Close-up shots of each service being performed professionally
3. **Introduction**: Wide shot of salon atmosphere or signature treatment room
4. **Testimonials** (3): Professional headshots of satisfied clients
5. **Instagram Gallery** (6): Mix of transformations, salon details, client happiness
6. **Footer background**: Subtle texture or blurred salon image

## Animations
**Minimal, Elegant Motion Only**:
- Fade-in on scroll for sections (opacity + slight y-translation)
- Hover lift on service cards (transform: translateY(-4px))
- Smooth transitions on all interactive elements (duration-300)
- **NO** complex animations, carousels, or distracting effects

## Accessibility
- Proper heading hierarchy (h1 → h2 → h3)
- Form labels clearly associated with inputs
- Sufficient contrast ratios throughout
- Focus indicators on all interactive elements
- Alt text for all imagery