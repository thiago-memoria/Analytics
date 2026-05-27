---
name: Educational Analytics Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#784b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#996100'
  on-tertiary-container: '#ffeedd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system is centered on clarity, objectivity, and academic excellence. It utilizes a **Modern Minimalist** aesthetic to ensure that complex data remains the focal point without unnecessary cognitive load. The UI should evoke a sense of reliability and progress, helping educators and administrators make informed decisions through a structured, professional interface.

The visual language is characterized by generous whitespace, a restricted but purposeful color palette, and high-quality functional typography. Every element serves a specific informational purpose, avoiding purely decorative flourishes to maintain a clean, institutional feel that remains approachable.

## Colors
The palette is engineered for semantic clarity within an educational context. 

- **Primary Blue (#2563EB):** Used for primary actions, branding, and active states.
- **Semantic Colors:** Green (#10B981) for growth and success metrics; Yellow (#F59E0B) for warnings or attention-required areas; Red (#EF4444) for critical failures or declining performance.
- **Neutrals:** A range of cool grays provides hierarchy. The background (#F8FAFC) is slightly tinted to reduce eye strain during long periods of data analysis, while cards remain pure white for maximum contrast.

## Typography
This design system utilizes **Inter** for all typography levels to ensure maximum legibility across data-heavy tables and dashboards. 

- **Headlines:** Use semi-bold weights with slight negative letter-spacing for a modern, compact look.
- **Body Text:** Optimized for readability with a 1.5x line-height ratio. 
- **Labels:** Used for table headers, metadata, and small captions; uppercase styling is reserved for the `label-sm` level to denote category headers or minor annotations.

## Layout & Spacing
The layout follows a **8px base grid** system to ensure mathematical consistency across all components.

- **Grid:** A 12-column fluid grid for desktop with 24px gutters. 
- **Page Margins:** Mobile devices use 16px lateral padding, while desktop environments expand to 32px or higher to maintain breathing room.
- **Structure:** Content is organized into "Dashboard Modules" (Cards). Vertical rhythm is maintained by using multiples of 8px for section spacing, typically 32px or 48px between major content blocks.

## Elevation & Depth
The design system uses a **low-contrast depth model** to maintain a flat, professional aesthetic. Depth is primarily communicated through:

1.  **Tonal Layers:** The background (#F8FAFC) acts as the base, with interactive elements and data containers (Cards) sitting on the primary surface (#FFFFFF).
2.  **Subtle Shadows:** Cards utilize a single, soft ambient shadow: `0px 1px 3px rgba(0, 0, 0, 0.08)`. This provides just enough lift to separate the content from the background without feeling heavy.
3.  **Refined Outlines:** Borders (#E2E8F0) are used instead of shadows for nested elements (like input fields or internal dividers) to keep the interface crisp and structured.

## Shapes
The shape language is **Soft and Approachable**. 

- **Primary Radius:** A default of 8px (`0.5rem`) is applied to standard components like buttons and inputs.
- **Container Radius:** Larger containers and cards use 12px to create a distinct visual hierarchy and a softer feel for large blocks of data.
- **Interactive States:** Focus states and selection indicators should follow the corner radius of their parent element.

## Components
Consistent component behavior is vital for an analytical tool:

- **Buttons:** Primary buttons use the Primary Blue background with white text. Secondary buttons use a subtle gray border with Primary Blue text. Corners are 8px.
- **Cards:** The core unit of the design. White background, 12px radius, and a subtle 1px border (#E2E8F0) + 1px shadow.
- **Input Fields:** 8px radius, #E2E8F0 border, and 12px horizontal padding. On focus, the border transitions to Primary Blue with a 2px outer glow.
- **Data Tables:** Row heights set to 56px for readability. Dividers use #F1F5F9. Header text uses `label-sm` in Secondary Text color.
- **Chips/Badges:** Small, 4px radius or fully pill-shaped. Use low-opacity versions of the semantic colors for the background (e.g., 10% Success Green) with full-opacity text for high contrast.
- **Icons:** Use **Lucide/Heroicons (Outline)** at a 2px stroke width. Icons should always be accompanied by labels or tooltips in analytical views.