https://agent.minimax.io/chat?id=330743613509835
myclioapp@gmail.com 
# Plagly Clone - Complete Writing Assistant Platform

A full-featured clone of the Plagly text analysis platform built with Next.js, TypeScript, and TailwindCSS.

## Features

### 1. Authentication System
- Login page with email/password
- Session-based authentication
- User dashboard access
- Demo accounts included

### 2. Plagiarism Checker
- Text input area with word limit tracking
- Mock plagiarism detection with realistic results
- Match highlighting and source attribution
- Detailed plagiarism reports

### 3. Citation Generator
- **10+ Citation Styles**: APA, MLA, Chicago, Harvard, Vancouver, IEEE, AMA, ACS, OSCOLA, CSE
- Four source types: URL, DOI, ISBN, Text
- Three-step workflow with visual progress
- Automatic metadata extraction simulation
- Copy citation functionality

### 4. AI Text Enhancer
- **6 Enhancement Types**:
  - Rewrite - Alternative wording
  - Summarize - Concise summaries
  - Expand - Add detail
  - Simplify - Easier language
  - Professional - Formal tone
  - Casual - Relaxed tone
- Multi-language support
- Real-time processing
- Side-by-side comparison

### 5. Grammar Checker
- Spelling error detection
- Grammar mistake identification
- Punctuation checking
- Style improvement suggestions
- Severity indicators (low, medium, high)

### 6. Essay Checker
- Comprehensive essay analysis
- **Four scoring categories**:
  - Readability score
  - Grammar score
  - Structure score
  - Overall score
- Detailed improvement suggestions
- Structure and flow analysis

### 7. AI Content Detector
- AI vs Human probability analysis
- Visual probability meters
- Detailed analysis explanation
- Pattern detection
- Important disclaimer notes

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4
- **Mock Backend**: JSON files + API routes
- **Authentication**: Cookie-based sessions

## Project Structure

```
plagly-clone/
├── app/
│   ├── api/                    # API routes (mock backend)
│   │   ├── auth/              # Authentication endpoints
│   │   ├── plagiarism/        # Plagiarism checking
│   │   ├── citation/          # Citation generation
│   │   ├── enhance/           # Text enhancement
│   │   ├── grammar/           # Grammar checking
│   │   ├── essay/             # Essay analysis
│   │   └── ai-detector/       # AI detection
│   ├── dashboard/             # Plagiarism checker page
│   ├── citation/              # Citation generator page
│   ├── enhance/               # AI enhancer page
│   ├── grammar/               # Grammar checker page
│   ├── essay/                 # Essay checker page
│   ├── ai-detector/           # AI detector page
│   ├── login/                 # Login page
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home page
├── components/
│   ├── auth/                  # Auth components
│   ├── common/                # Shared components
│   │   └── Navigation.tsx     # Main navigation
│   └── tools/                 # Tool-specific components
├── data/
│   ├── users.json             # User accounts
│   ├── citation-styles.json   # Citation style definitions
│   └── plagiarism-sources.json # Mock plagiarism sources
├── lib/
│   └── types/
│       └── index.ts           # TypeScript types
└── public/                    # Static assets
```

## Demo Accounts

### Free Tier
- Email: `demo@plagly.com`
- Password: `demo123`
- Word Limit: 1,000 words
- Checks Remaining: 5

### Pro Tier
- Email: `pro@plagly.com`
- Password: `pro123`
- Word Limit: 10,000 words
- Checks Remaining: 100

## Installation & Setup

### Prerequisites
- Node.js 20.9.0 or higher
- pnpm (recommended) or npm

### Installation Steps

1. Navigate to project directory:
```bash
cd plagly-clone
```

2. Install dependencies:
```bash
pnpm install
```

3. Run development server:
```bash
pnpm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
pnpm run build
pnpm start
```

## API Endpoints

All API endpoints return JSON responses and simulate realistic processing times.

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/session` - Check session status

### Tools
- `POST /api/plagiarism/check` - Check text for plagiarism
- `POST /api/citation/generate` - Generate citations
- `POST /api/enhance/text` - Enhance text with AI
- `POST /api/grammar/check` - Check grammar
- `POST /api/essay/check` - Analyze essay
- `POST /api/ai-detector/check` - Detect AI content

## Design Features

### Color Scheme
- Primary: Purple (#8B5CF6)
- Accent colors for different tools
- Clean, modern interface
- Responsive design

### UI Components
- Card-based layouts
- Smooth transitions
- Hover effects
- Progress indicators
- Tab navigation
- Modal dialogs

### User Experience
- Intuitive navigation
- Clear visual feedback
- Loading states
- Error handling
- Success messages
- Tooltips and help text

## Mock Data & Algorithms

### Plagiarism Detection
- Random match generation based on text content
- Realistic similarity scores (60-100%)
- Multiple source attribution
- Word count tracking

### Citation Generation
- Rule-based formatting for each style
- Metadata extraction simulation
- Current year auto-fill
- Source type handling

### Text Enhancement
- Pattern-based text transformation
- Style-specific modifications
- Preserve original meaning
- Natural-sounding results

### Grammar Checking
- Pattern matching for common errors
- Contextual suggestions
- Severity classification
- Multiple issue types

### Essay Analysis
- Readability calculations
- Structure evaluation
- Grammar assessment
- Actionable feedback

### AI Detection
- Heuristic-based analysis
- Text characteristic evaluation
- Probability scoring
- Detailed explanations

## Limitations & Notes

1. **Mock Backend**: All processing is simulated. No real plagiarism checking or AI processing occurs.
2. **No Persistence**: Data is not saved between sessions.
3. **Demo Purpose**: This is a demonstration clone for educational purposes.
4. **Node Version**: Requires Node.js 20.9.0 or higher for Next.js 16.

## Future Enhancements

- Real-time collaborative editing
- Document history
- Export reports to PDF
- Integration with real plagiarism APIs
- User preferences and settings
- Multi-language interface
- Mobile app
- Browser extension

## License

This is a demo project created for educational purposes.

## Acknowledgments

- Inspired by Plagly.com
- Built with Next.js, React, and TailwindCSS
- Icons from Heroicons (SVG)
