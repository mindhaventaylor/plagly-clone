# Design Specification - Plagly Clone Premium Redesign

## 1. Direction & Rationale

**Style:** Modern SaaS Premium with Gradient Depth

The design transforms Plagly from a functional tool into a sophisticated writing platform targeting professionals, students, and content creators (ages 18-35). The gradient color system (indigo → purple → cyan) creates visual depth and modern energy while maintaining professional trust. Complete dark/light theme support acknowledges power users who work in varied lighting conditions. Framer Motion animations elevate every interaction beyond standard web applications into premium software territory.

**Real-World Examples:**
- Linear (modern gradients, dark mode excellence)
- Stripe (sophisticated color usage, subtle animations)
- Vercel (clean typography, professional aesthetic)

**Essence:** Premium academic software with consumer-grade delight. Trust meets innovation.

---

## 2. Design Tokens

### 2.1 Color System

**Primary Gradient Palette**

| Token | Value | Usage | WCAG AA Contrast |
|-------|-------|-------|------------------|
| `indigo-50` | `#EEF2FF` | Light mode backgrounds | - |
| `indigo-100` | `#E0E7FF` | Light mode surfaces | - |
| `indigo-500` | `#4F46E5` | Primary brand (start gradient) | 4.58:1 on white |
| `indigo-600` | `#4338CA` | Primary hover states | 6.14:1 on white |
| `indigo-900` | `#312E81` | Dark text accents | 12.6:1 on white |
| `purple-400` | `#A78BFA` | Gradient mid-point light | - |
| `purple-500` | `#7C3AED` | Primary brand (mid gradient) | 5.21:1 on white |
| `purple-600` | `#6D28D9` | Accent interactions | 7.43:1 on white |
| `cyan-400` | `#22D3EE` | Gradient end light | - |
| `cyan-500` | `#06B6D4` | Success states, accents | 3.68:1 on white |
| `cyan-600` | `#0891B2` | Cyan interactions | 5.12:1 on white |

**Neutral Palette** (5% indigo tint for cohesion)

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `neutral-50` | `#F8F9FC` | `#0F1115` | Page background |
| `neutral-100` | `#F1F3F9` | `#1A1D24` | Surface background |
| `neutral-200` | `#E5E8F0` | `#25282F` | Borders light |
| `neutral-300` | `#CBD0E0` | `#3A3E47` | Borders medium |
| `neutral-400` | `#9CA3B8` | `#6B7280` | Disabled text |
| `neutral-600` | `#525866` | `#9CA3AF` | Secondary text |
| `neutral-700` | `#374151` | `#D1D5DB` | Body text |
| `neutral-900` | `#111827` | `#F9FAFB` | Headings |

**Semantic Colors**

| Token | Light Value | Dark Value | Usage |
|-------|-------------|------------|-------|
| `success-500` | `#10B981` (green) | `#34D399` | Success states, 100% scores |
| `warning-500` | `#F59E0B` (amber) | `#FBBF24` | Warning states, medium scores |
| `error-500` | `#EF4444` (red) | `#F87171` | Error states, high plagiarism |
| `info-500` | `#3B82F6` (blue) | `#60A5FA` | Info messages |

**Background Gradients**

| Token | Value | Usage |
|-------|-------|-------|
| `gradient-primary` | `linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)` | Hero sections, CTAs |
| `gradient-subtle` | `linear-gradient(180deg, #F8F9FC 0%, #F1F3F9 100%)` | Light mode page backgrounds |
| `gradient-dark` | `linear-gradient(180deg, #0F1115 0%, #1A1D24 100%)` | Dark mode page backgrounds |
| `gradient-card` | `linear-gradient(145deg, rgba(79,70,229,0.05) 0%, rgba(6,182,212,0.05) 100%)` | Card overlays on hover |

**Key WCAG Validations:**
- Indigo-500 on white: 4.58:1 ✓
- Purple-500 on white: 5.21:1 ✓
- Neutral-700 on Neutral-50: 11.2:1 ✓ (AAA)
- Neutral-900 on white: 18.7:1 ✓ (AAA)

### 2.2 Typography

**Font Families**

| Token | Value | Usage |
|-------|-------|-------|
| `font-display` | `'Poppins', sans-serif` | Headings, hero text, emphasis |
| `font-body` | `'Inter', system-ui, sans-serif` | Body text, UI elements, navigation |
| `font-mono` | `'JetBrains Mono', monospace` | Code blocks, citations |

**Type Scale** (Major Third 1.25 ratio)

| Token | Size | Line Height | Usage |
|-------|------|-------------|-------|
| `text-xs` | 12px | 16px (1.33) | Captions, labels |
| `text-sm` | 14px | 20px (1.43) | Secondary text, metadata |
| `text-base` | 16px | 24px (1.5) | Body text, default |
| `text-lg` | 18px | 28px (1.56) | Emphasized body |
| `text-xl` | 20px | 28px (1.4) | Subheadings |
| `text-2xl` | 24px | 32px (1.33) | Section titles |
| `text-3xl` | 30px | 36px (1.2) | Page headings |
| `text-4xl` | 36px | 40px (1.11) | Hero secondary |
| `text-5xl` | 48px | 56px (1.17) | Hero primary |
| `text-6xl` | 64px | 72px (1.13) | Landing hero |

**Font Weights**

| Token | Value | Usage |
|-------|-------|-------|
| `font-regular` | 400 | Body text (Inter) |
| `font-medium` | 500 | Navigation, buttons (Inter) |
| `font-semibold` | 600 | Subheadings, emphasis (Poppins/Inter) |
| `font-bold` | 700 | Headings (Poppins) |
| `font-extrabold` | 800 | Hero text (Poppins) |

**Letter Spacing**

| Token | Value | Usage |
|-------|-------|-------|
| `tracking-tight` | -0.02em | Large headings (48px+) |
| `tracking-normal` | 0em | Body text, most UI |
| `tracking-wide` | 0.05em | ALL CAPS labels |

### 2.3 Spacing (4pt Grid System)

**Core Scale** (prefer 8pt multiples)

| Token | Value | Common Usage |
|-------|-------|--------------|
| `space-1` | 4px | Icon padding, tight gaps |
| `space-2` | 8px | Component internal spacing |
| `space-3` | 12px | Button padding vertical |
| `space-4` | 16px | Card padding small, gaps |
| `space-6` | 24px | Section internal spacing |
| `space-8` | 32px | Card padding standard |
| `space-12` | 48px | Card padding large, section gaps |
| `space-16` | 64px | Section vertical spacing |
| `space-24` | 96px | Hero section padding |
| `space-32` | 128px | Major section separation |

### 2.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Tags, badges |
| `radius-md` | 8px | Buttons, inputs |
| `radius-lg` | 12px | Small cards |
| `radius-xl` | 16px | Standard cards |
| `radius-2xl` | 24px | Large cards, modals |
| `radius-full` | 9999px | Circular elements, pills |

### 2.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px 0 rgba(0,0,0,0.05)` | Subtle borders |
| `shadow-card` | `0 4px 12px -2px rgba(79,70,229,0.08), 0 2px 4px -1px rgba(0,0,0,0.04)` | Cards default |
| `shadow-card-hover` | `0 12px 24px -4px rgba(79,70,229,0.15), 0 4px 8px -2px rgba(0,0,0,0.08)` | Cards on hover |
| `shadow-modal` | `0 20px 40px -8px rgba(79,70,229,0.25), 0 8px 16px -4px rgba(0,0,0,0.12)` | Modals, popovers |

**Dark Mode Adjustments:** Reduce shadow opacity by 50% and add subtle glow: `0 4px 12px rgba(124,58,237,0.15)`

### 2.6 Animation Timing

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| `duration-fast` | 150ms | `ease-out` | Micro-interactions, hovers |
| `duration-normal` | 250ms | `ease-out` | Buttons, toggles |
| `duration-slow` | 350ms | `ease-in-out` | Theme transitions, page loads |
| `duration-slower` | 500ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Progress animations |

---

## 3. Component Specifications

### 3.1 Hero Section (Landing Page)

**Structure:**
- Container: Full-width with `gradient-primary` background
- Content: Centered 8-column grid (max-width 1200px)
- Height: 500-600px
- Vertical padding: `space-24` (96px)

**Typography:**
- Headline: `text-6xl`, `font-extrabold`, Poppins, white color, `tracking-tight`
- Subheadline: `text-xl`, `font-regular`, Inter, white/90% opacity
- CTA button: `text-lg`, `font-semibold`

**Interactive Elements:**
- Primary CTA: 56px height, `radius-xl`, white background, gradient text, `shadow-card-hover`
- Hover: Scale 1.02, lift 4px (transform), duration `duration-normal`

**Framer Motion:**
- Headline: Fade in + slide up 20px, stagger 100ms per word
- Subheadline: Fade in + slide up 20px, delay 200ms
- CTA: Fade in + slide up 20px, delay 400ms

### 3.2 Feature Card (Tool Cards)

**Structure:**
- Dimensions: Auto height, padding `space-8` (32px)
- Background: `neutral-100` light mode, `neutral-100` dark mode
- Border: 1px `neutral-200` / `neutral-300`
- Border radius: `radius-xl` (16px)
- Shadow: `shadow-card` default

**States:**
- Default: `shadow-card`, transform scale(1)
- Hover: `shadow-card-hover`, transform scale(1.02), `gradient-card` overlay, lift 8px
- Active: Scale 0.98, duration `duration-fast`

**Content Layout:**
- Icon container: 48×48px, `radius-lg`, gradient background (tool-specific color)
- Title: `text-2xl`, `font-semibold`, Poppins, `neutral-900`
- Description: `text-base`, `font-regular`, Inter, `neutral-600`, line-height 1.6
- Arrow link: `text-lg`, gradient text, translate-x on hover

**Icon Animation (Lucide React):**
- Hover: Rotate 5deg, scale 1.1, duration `duration-normal`

**Framer Motion:**
- Card entrance: Fade in + slide up 30px, stagger 80ms per card
- Hover: Spring animation (stiffness: 300, damping: 20)

### 3.3 Circular Progress Indicator (Animated)

**Structure:**
- SVG circle: 120px diameter (mobile: 96px)
- Stroke width: 8px
- Background circle: `neutral-200` / `neutral-700`
- Progress circle: Gradient stroke (conditional color based on score)

**Color Logic:**
- 0-40%: `error-500` (red gradient)
- 41-70%: `warning-500` (amber gradient)
- 71-100%: `success-500` (green gradient)

**Center Content:**
- Percentage: `text-4xl`, `font-bold`, Poppins
- Label: `text-sm`, `font-medium`, Inter, `neutral-600`

**Animation:**
- Progress arc: Animate from 0 to value over `duration-slower` (500ms)
- Easing: `cubic-bezier(0.65, 0, 0.35, 1)` (ease-in-out-cubic)
- Number counter: Count up from 0 to value, synchronized with arc

**Framer Motion:**
- Use `motion.circle` with `pathLength` animation from 0 to 1
- Use `motion.span` with custom counter hook for numbers

### 3.4 Button System (2 Variants)

**Primary Button:**
- Height: 48px (56px for hero CTAs)
- Padding: `space-4` × `space-8` (16px × 32px)
- Background: `gradient-primary` or solid `indigo-500`
- Text: `text-base`, `font-semibold`, Inter, white
- Border radius: `radius-md` (8px)
- Shadow: `shadow-card`

**States:**
- Hover: Brightness 110%, `shadow-card-hover`, lift 2px
- Active: Scale 0.97, duration `duration-fast`
- Disabled: Opacity 50%, cursor not-allowed

**Secondary Button:**
- Same structure as Primary
- Background: `neutral-100` light, `neutral-800` dark
- Text: `neutral-900` light, `neutral-100` dark
- Border: 1px solid `neutral-300`
- Hover: Background `neutral-200`, border `indigo-500`

**Framer Motion:**
- Tap: Spring animation, scale 0.95
- Hover: Lift with shadow increase

### 3.5 Input Field System

**Structure:**
- Height: 48px (single-line) or auto (textarea)
- Padding: `space-3` × `space-4` (12px × 16px)
- Background: White light mode, `neutral-800` dark mode
- Border: 1px solid `neutral-300` / `neutral-600`
- Border radius: `radius-md` (8px)
- Typography: `text-base`, `font-regular`, Inter

**States:**
- Focus: Border `indigo-500` 2px, shadow `0 0 0 4px rgba(79,70,229,0.1)`, outline none
- Error: Border `error-500`, shake animation
- Disabled: Background `neutral-100`, opacity 60%

**Label:**
- Typography: `text-sm`, `font-medium`, Inter, `neutral-700`
- Margin bottom: `space-2` (8px)

**Helper Text:**
- Typography: `text-sm`, `font-regular`, Inter, `neutral-600` (error: `error-500`)
- Margin top: `space-2` (8px)

**Framer Motion:**
- Focus: Scale ring from center, duration `duration-fast`
- Error: Shake 5px left/right 3 times, duration 400ms

### 3.6 Recharts Visualization Pattern

**Common Configuration:**
- Font family: Inter
- Colors: Use gradient palette (indigo, purple, cyan)
- Grid: `neutral-200` light, `neutral-700` dark, stroke-dasharray: 3 3
- Tooltips: `neutral-900` background dark mode, white light mode, `radius-lg`, `shadow-modal`

**Line Chart (Progress Over Time):**
- Line stroke: 3px, gradient from `indigo-500` to `cyan-500`
- Area fill: Gradient with 30% opacity
- Dots: 6px radius, white fill, 2px stroke matching line color
- Animation: Draw path over 800ms ease-out

**Bar Chart (Score Comparisons):**
- Bar fill: Gradient per bar (conditional based on value)
- Bar radius: Top corners 4px
- Gap between bars: 8px
- Animation: Grow from bottom over 600ms ease-out

**Radial Progress (Alternative to Circular):**
- Inner radius: 60%
- Outer radius: 80%
- Fill: Gradient matching score logic
- Background: `neutral-200` / `neutral-700`
- Animation: Sweep clockwise over 500ms

---

## 4. Layout & Responsive Strategy

**Reference:** `docs/content-structure-plan.md` for page structure

### 4.1 Global Layout System

**Breakpoints:**
- `sm`: 640px (mobile landscape)
- `md`: 768px (tablet portrait)
- `lg`: 1024px (tablet landscape, small desktop)
- `xl`: 1280px (desktop)
- `2xl`: 1536px (large desktop)

**Container Widths:**
- Max width: 1400px
- Horizontal padding: `space-4` (mobile), `space-6` (tablet), `space-8` (desktop)
- Centered with `mx-auto`

**Grid System:**
- 12-column grid (CSS Grid or Tailwind)
- Gap: `space-6` (24px) default
- Tool cards: 1 col (mobile), 2 col (tablet), 3 col (desktop)
- Content + sidebar: 8/4 split (desktop), stack on mobile

### 4.2 Page Pattern Mapping

**Home Page (Landing):**
- Hero: Full-width gradient, centered 8-col content, 500-600px height
- Feature Cards: 3-col grid → 2-col (tablet) → 1-col (mobile), gap `space-6`
- CTA Banner: Full-width gradient, centered content, `space-12` padding
- Footer: Full-width `neutral-100` background, centered content

**Tool Pages (Dashboard, Citation, etc.):**
- Page Header: Title `text-3xl`, description `text-lg`, margin bottom `space-8`
- Main Content: Card layout with `radius-xl`, padding `space-8`, `shadow-card`
- Tabs: Horizontal tabs with underline indicator, gap `space-6`
- Results Section: 2-col grid (desktop) → 1-col (mobile), progress indicators + data cards

**Login Page:**
- Centered card: Max width 448px, `space-8` padding, `shadow-card-hover`
- Vertical form spacing: `space-6` between fields
- Button: Full width, `space-12` margin top

### 4.3 Dark/Light Theme Implementation

**Theme Toggle:**
- Position: Navigation bar, right side before user menu
- Icon: Sun/Moon (Lucide React icons)
- Size: 24px icon in 40×40px button
- Animation: Rotate 180deg on toggle, fade icon swap

**Theme Transition:**
- Global CSS: `transition: background-color 350ms ease-in-out, color 350ms ease-in-out`
- Apply to: `body`, `.card`, `.button`, `.input`
- Use CSS variables for all colors, swap values on theme change

**Storage:**
- Save preference to `localStorage`
- Respect `prefers-color-scheme` media query on first visit
- Apply theme before page render to prevent flash

### 4.4 Responsive Adaptations

**Typography:**
- Hero: `text-5xl` (mobile) → `text-6xl` (desktop)
- Headings: `text-2xl` (mobile) → `text-3xl` (desktop)
- Line height: Increase by 0.1 on mobile for readability

**Spacing:**
- Section gaps: `space-12` (mobile) → `space-16` (desktop)
- Card padding: `space-6` (mobile) → `space-8` (desktop)

**Navigation:**
- Desktop: Horizontal menu, all links visible
- Mobile: Hamburger menu → slide-in drawer from right, full-height overlay

**Touch Targets:**
- Minimum: 44×44px (iOS guidelines)
- Button height: 48px minimum
- Icon buttons: 40×40px with 8px inner padding

---

## 5. Interaction & Animation Standards

### 5.1 Framer Motion Patterns

**Page Transitions:**
```javascript
// Container variants
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0 }
transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] }
```

**Staggered List (Feature Cards):**
```javascript
container: { staggerChildren: 0.08 }
item: { 
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 }
}
```

**Hover Lift (Cards, Buttons):**
```javascript
whileHover: { 
  y: -8, 
  scale: 1.02,
  transition: { duration: 0.25, ease: 'easeOut' }
}
```

**Tap Feedback:**
```javascript
whileTap: { scale: 0.97 }
```

**Progress Animation:**
```javascript
pathLength: { from: 0, to: 1 }
transition: { duration: 0.5, ease: 'easeInOut' }
```

### 5.2 Micro-Interactions

**Button Hover:**
- Transform: translateY(-2px), duration 150ms
- Shadow: Increase from `shadow-card` to `shadow-card-hover`
- Background: Brightness 110%

**Card Hover:**
- Transform: translateY(-8px) scale(1.02), duration 250ms
- Shadow: Increase to `shadow-card-hover`
- Overlay: `gradient-card` fade in at 100% opacity

**Input Focus:**
- Border: Animate width from 1px to 2px
- Ring: Scale from 0 to 1, opacity 0 to 100%, duration 150ms
- Color: Transition to `indigo-500`

**Tab Switch:**
- Indicator: Animate underline width + translateX to new tab, duration 250ms
- Content: Fade out (100ms) → Fade in (200ms) with 20px vertical offset

**Theme Toggle:**
- Icon: Rotate 180deg + scale 0.8 → 1, duration 350ms
- Background: Smooth color transition over 350ms
- Text colors: Staggered transition (50ms delay per element)

### 5.3 Loading States

**Spinner (Circular):**
- Size: 24px (inline), 48px (full-page)
- Border: 3px, `neutral-300` background, `indigo-500` foreground
- Animation: Rotate 360deg linear infinite, 800ms duration

**Skeleton Screens:**
- Background: `neutral-200` light, `neutral-700` dark
- Animation: Shimmer effect (gradient translateX -100% to 100%), 1500ms infinite
- Border radius: Match content shape

**Progress Bar (Linear):**
- Height: 4px
- Background: `neutral-200` / `neutral-700`
- Fill: `gradient-primary`
- Animation: Indeterminate (slide left to right), 1500ms ease-in-out infinite

### 5.4 Performance Rules

**GPU-Accelerated Only:**
- ✅ Animate: `transform`, `opacity`
- ❌ Never: `width`, `height`, `margin`, `padding`, `top`, `left`

**Reduced Motion:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**Lazy Loading:**
- Images: Use Next.js `<Image>` with lazy loading
- Charts: Render only when in viewport (Intersection Observer)
- Animations: Pause when tab not active

---

## Design System Summary

This specification transforms Plagly into a premium SaaS application through:

1. **Sophisticated gradient system** (indigo → purple → cyan) creating depth beyond flat purple
2. **Complete dark mode** with smooth transitions and theme persistence
3. **Framer Motion animations** elevating every interaction with professional polish
4. **Modern typography pairing** (Poppins + Inter) balancing personality with readability
5. **Recharts integration** for data-driven tool results with animated visualizations
6. **Lucide React icons** providing consistent, scalable iconography
7. **Premium spacing** (generous 32-48px card padding, 64-96px section gaps)
8. **Performance-first animations** (transform/opacity only, reduced motion support)

All design decisions maintain accessibility (WCAG AA minimum), support responsive design (320px-2560px), and prioritize implementation clarity for senior frontend engineers.
