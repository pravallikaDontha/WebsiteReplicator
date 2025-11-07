# Design Guidelines: Travel & Taxi Service Website

## Design Approach
**Reference-Based Design** inspired by dntravels.in and modern travel booking platforms (Airbnb, Booking.com). Focus on trust-building through visual clarity, prominent CTAs, and service showcase.

**Core Principles:**
- Trust & credibility through professional presentation
- Easy service discovery with card-based layouts
- Mobile-first responsive design
- Clear call-to-action hierarchy throughout

---

## Typography System

**Font Selection:**
- Primary: 'Inter' or 'Poppins' (Google Fonts) - clean, modern sans-serif
- Headings: Semi-bold to Bold (600-700 weight)
- Body: Regular to Medium (400-500 weight)

**Type Scale:**
- Hero Heading: text-4xl to text-6xl (responsive)
- Section Headings: text-3xl to text-4xl
- Card Titles: text-xl to text-2xl
- Body Text: text-base to text-lg
- Small Text/Labels: text-sm

---

## Layout & Spacing System

**Tailwind Spacing Units:** Consistently use 4, 6, 8, 12, 16, 20, 24 for margins and padding
- Component spacing: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 (mobile)
- Grid gaps: gap-6 to gap-8
- Container: max-w-7xl with px-4 to px-8

**Grid Systems:**
- Service Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Destination Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Vehicle Fleet: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Two-column content: grid-cols-1 lg:grid-cols-2

---

## Component Library

### Navigation
- Sticky header with logo (left), navigation links (center), CTA button (right)
- Mobile: Hamburger menu with slide-in drawer
- Height: h-20
- Include phone number prominently

### Hero Section
- Full-width section with large background image
- Centered content with company logo/name
- Primary heading with value proposition
- Two prominent CTA buttons (Call & WhatsApp) with blurred backgrounds
- Height: min-h-[500px] to min-h-[600px]

### Service Cards
- Rounded corners (rounded-lg to rounded-xl)
- Image at top (aspect-square or aspect-video)
- Title (text-xl, bold)
- "Explore" or "Book Now" button
- Hover: subtle lift effect (shadow transition)
- Padding: p-6

### Destination Cards
- Compact card design with image overlay
- Location name overlaid on image (bottom)
- Rounded corners (rounded-lg)
- Hover: slight zoom on image

### Vehicle Fleet Display
- Horizontal card layout
- Vehicle image (left), details (right) on desktop
- Stack on mobile
- Include: vehicle name, seating capacity, key features

### Informational Sections
- Alternating layouts: text-left with image-right, then reverse
- Max-width prose for readability (max-w-prose)
- Generous line-height (leading-relaxed)

### Footer
- Three-column layout: Quick Navigation, Contact, Company Info
- Company logo at top
- Social media icons
- Copyright notice
- Dark background treatment

### Buttons & CTAs
- Primary CTA: Larger size (px-8 py-3), rounded-lg, bold text
- Secondary: Ghost or outlined style
- Phone/WhatsApp CTAs: Include icons (Heroicons)
- Consistent border-radius across all buttons

---

## Images

**Required Images:**

1. **Hero Section:** Large, professional image of luxury taxi/travelers on scenic route (1920x800px minimum)

2. **Service Cards (5 images):**
   - Srisailam temple/pilgrimage scene
   - Highway/outstation travel
   - City landmarks sightseeing
   - Clock/schedule for hourly packages
   - Airport terminal/airplane

3. **Destination Cards (15-20 images):**
   - High-quality landmark photos for each destination (Srisailam, Vijayawada, Tirupati, Warangal, etc.)
   - Consistent aspect ratio (4:3 or 16:9)

4. **Vehicle Fleet (6-8 images):**
   - Professional car photos: Swift Dzire, Etios, Ertiga, Innova, Innova Crysta, Tempo Traveller
   - White/transparent backgrounds preferred
   - Side-angle view showing vehicle profile

5. **Content Sections:**
   - 2-3 supporting images showing happy customers, professional drivers, or vehicle interiors

**Image Treatment:**
- Rounded corners throughout
- Subtle shadow on cards
- Maintain consistent aspect ratios within sections
- Optimize for web performance

---

## Animation & Interactions
Use sparingly for polish:
- Card hover: subtle shadow increase and lift (transform translateY)
- Button hover: slight scale or background transition
- Smooth scroll behavior
- Fade-in on scroll for sections (optional enhancement)

**No complex animations** - prioritize fast load times and performance.