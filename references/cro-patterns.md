# CRO Patterns — BizSite Builder

## Non-Negotiable Rules (all templates)

1. **Click-to-call above the fold on mobile** — `<a href="tel:{{PHONE_RAW}}">` button visible at 375px without scrolling
2. **Rating badge in hero** — star rating + review count in hero, not below the fold
3. **One primary CTA per section** — never two `.btn--primary` in the same section
4. **Sticky nav includes CTA** — nav bar fixed to top, contains primary action button
5. **Reviews above 60% scroll mark** — reviews section appears before the 60% scroll point
6. **Mobile-first CSS** — write for 375px, use min-width media queries to scale up
7. **Open Now indicator** — JS calculates from hours data, shows green "Open Now" or red "Closed"
8. **No dead forms** — contact form is visual-only; click-to-call and mailto: are the real actions

## CTA Text by Industry

| Industry | Primary CTA | Secondary CTA |
|----------|------------|--------------|
| contractor | "Get a Free Quote" | "Call Now" |
| restaurant | "Reserve a Table" | "Get Directions" |
| salon | "Book Your Visit" | "Call to Schedule" |
| medical | "Book Appointment" | "Call Our Office" |
| fitness | "Start Free Trial" | "View Classes" |
| legal | "Free Consultation" | "Call Now" |
| retail | "Get Directions" | "Call Us" |
| auto | "Get a Quote" | "Call Now" |
| landscaping | "Get a Free Quote" | "Call Today" |
| realestate | "Browse Listings" | "Contact Agent" |
| photography | "Book a Session" | "View Portfolio" |
| education | "Book Trial Session" | "Call to Learn More" |

## Mobile Layout Rules
- Nav: hamburger at < 768px, inline links at ≥ 768px
- Hero: full-width CTA button at < 480px
- Grid cards: 1 col at < 480px, 2 col at < 768px, 3 col at ≥ 768px
- Font scaling: heading 2rem mobile → 3.5rem desktop
- Tap targets: minimum 44×44px for all interactive elements

## Section Order (optimized for scroll depth)
1. Sticky Nav (always visible)
2. Hero (rating + primary CTA above fold)
3. Trust Bar (credibility immediately after hero)
4. Core Value Section (services/menu/portfolio)
5. Reviews (social proof — must be above 60% scroll)
6. Hours + Secondary CTA
7. Contact (directions + mailto)
8. Footer
