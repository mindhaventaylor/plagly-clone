# Content Structure Plan - Plagly Clone Design Update

## 1. Material Inventory

**Existing Pages:**
- `app/page.tsx` - Landing page with hero + 6 tool cards
- `app/login/page.tsx` - Authentication page
- `app/dashboard/page.tsx` - Plagiarism checker (main tool)
- `app/citation/page.tsx` - Citation generator
- `app/enhance/page.tsx` - AI text enhancer
- `app/grammar/page.tsx` - Grammar checker
- `app/essay/page.tsx` - Essay checker
- `app/ai-detector/page.tsx` - AI content detector

**Visual Assets:**
- `public/` - Academic hero images, AI enhance graphics, citation tool images, grammar check visuals, plagiarism check images
- Custom SVG icons throughout (file, globe, window icons)

**Data Files:**
- `data/users.json` - User accounts with tier information
- `data/citation-styles.json` - 10 citation style definitions
- `data/plagiarism-sources.json` - Mock plagiarism source database

**Components:**
- `components/common/Navigation.tsx` - Main navigation
- `lib/types/index.ts` - TypeScript type definitions

## 2. Website Structure

**Type:** MPA (Multi-Page Application)

**Reasoning:** 
- 8 distinct pages with unique purposes
- Multiple user workflows (check plagiarism, generate citations, enhance text, etc.)
- Different tool interfaces requiring dedicated pages
- Comprehensive feature set serving various user needs

## 3. Page/Section Breakdown

### Page 1: Home (`/`)
**Purpose:** Landing page to showcase features and drive sign-ups

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Hero | Hero Pattern (Gradient) | `app/page.tsx` L13-25 | Main headline + tagline + CTA | - |
| Features Grid | Feature Card Grid (6 cards) | `app/page.tsx` L28-117 | Tool names + descriptions | - |
| CTA Banner | Gradient CTA Section | `app/page.tsx` L120-129 | Secondary CTA + messaging | - |
| Footer | Footer Pattern | `app/page.tsx` L132-139 | Copyright + disclaimer | - |

### Page 2: Login (`/login`)
**Purpose:** User authentication

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Login Form | Centered Card Pattern | `app/login/page.tsx` | Email/password inputs + demo accounts info | - |

### Page 3: Plagiarism Checker (`/dashboard`)
**Purpose:** Main plagiarism detection tool

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | `app/dashboard/page.tsx` L87-90 | Page title + description | - |
| Input Panel | Tabbed Content Card | `app/dashboard/page.tsx` L92-145 | Text input area + word counter | - |
| Results Display | Results Card with Progress | `app/dashboard/page.tsx` L147-233 | Similarity score + matched sources | - |
| Progress Indicator | Circular Progress (Animated) | Results section | Plagiarism percentage | - |

### Page 4: Citation Generator (`/citation`)
**Purpose:** Generate academic citations in multiple formats

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | Page component | Title + description | - |
| Citation Wizard | Multi-step Form Pattern | `data/citation-styles.json` | 10 citation styles (APA, MLA, Chicago, Harvard, Vancouver, IEEE, AMA, ACS, OSCOLA, CSE) | - |
| Results Display | Code Block Card | Results section | Generated citation with copy button | - |

### Page 5: AI Text Enhancer (`/enhance`)
**Purpose:** AI-powered text transformation

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | Page component | Title + description | - |
| Enhancement Options | Button Group (6 modes) | Page component | Enhancement types: Rewrite, Summarize, Expand, Simplify, Professional, Casual | - |
| Comparison View | Side-by-side Cards | Results section | Original vs Enhanced text | - |

### Page 6: Grammar Checker (`/grammar`)
**Purpose:** Grammar and spelling analysis

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | Page component | Title + description | - |
| Input Panel | Text Editor Card | Input section | Text input area | - |
| Issues List | Issue Cards with Severity | Results section | Grammar issues with suggestions | - |
| Score Display | Circular Progress (Animated) | Results section | Grammar score 0-100 | - |

### Page 7: Essay Checker (`/essay`)
**Purpose:** Comprehensive essay analysis

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | Page component | Title + description | - |
| Input Panel | Text Editor Card | Input section | Essay text area | - |
| Score Dashboard | Metric Cards Grid (4 metrics) | Results section | Readability, Grammar, Structure, Overall scores | - |
| Suggestions List | Accordion/List Pattern | Results section | Actionable improvement suggestions | - |

### Page 8: AI Detector (`/ai-detector`)
**Purpose:** Detect AI-generated content

**Content Mapping:**

| Section | Component Pattern | Data File Path | Content to Extract | Visual Asset (Content ONLY) |
|---------|------------------|-------------|-------------------|------------------------------|
| Page Header | Tool Header Pattern | Page component | Title + description | - |
| Input Panel | Text Editor Card | Input section | Text input area | - |
| Detection Results | Dual Progress Meters | Results section | AI probability % + Human probability % | - |
| Analysis Details | Info Cards | Results section | Detection explanations + disclaimers | - |

## 4. Content Analysis

**Information Density:** Medium
- 8 pages with distinct tool interfaces
- Each tool has 2-3 main sections (input, processing, results)
- Moderate text content with focus on interactive functionality

**Content Balance:**
- Images: 10+ reference images (15%)
- Data/Charts: Scores, percentages, progress indicators (35%)
- Interactive Forms: Text inputs, buttons, controls (50%)
- Content Type: Tool-focused / Interactive / Data-driven

**Design Transformation Notes:**
- Current design uses simple purple (#8B5CF6) throughout
- New design requires gradient system (indigo → purple → cyan)
- All tools need animated progress indicators
- Results sections need Recharts visualizations
- Dark theme must be fully supported across all pages
- Framer Motion animations required for all interactions
