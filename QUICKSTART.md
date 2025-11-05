# Quick Start Guide

## Plagly Clone - Get Running in 5 Minutes

### Step 1: Check Prerequisites

Ensure you have Node.js 20.9.0 or higher:
```bash
node --version
```

If you need to upgrade:
```bash
# Using nvm (recommended)
nvm install 20
nvm use 20

# Or download from nodejs.org
```

### Step 2: Install Dependencies

```bash
cd plagly-clone
pnpm install
```

Don't have pnpm? Install it:
```bash
npm install -g pnpm
```

### Step 3: Start Development Server

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 4: Login & Test

Use these demo accounts:

**Free Account**
- Email: `demo@plagly.com`
- Password: `demo123`

**Pro Account**
- Email: `pro@plagly.com`
- Password: `pro123`

### Step 5: Explore Features

1. **Plagiarism Checker** - Paste text and check for plagiarism
2. **Citation Generator** - Generate citations in 10+ styles
3. **AI Enhancer** - Rewrite, summarize, or change tone
4. **Grammar Checker** - Find and fix grammar errors
5. **Essay Checker** - Get comprehensive essay feedback
6. **AI Detector** - Detect AI-generated content

## Production Build

```bash
# Build the app
pnpm run build

# Start production server
pnpm start
```

## Common Issues

### Port 3000 already in use?
```bash
PORT=3001 pnpm run dev
```

### Build errors?
```bash
# Clean and reinstall
rm -rf node_modules .next
pnpm install
```

### Module not found?
Make sure you're in the `plagly-clone` directory and dependencies are installed.

## Project Structure

```
plagly-clone/
├── app/              # Pages and API routes
│   ├── dashboard/    # Plagiarism checker
│   ├── citation/     # Citation generator
│   ├── enhance/      # AI text enhancer
│   ├── grammar/      # Grammar checker
│   ├── essay/        # Essay checker
│   ├── ai-detector/  # AI detector
│   └── api/          # Backend APIs
├── components/       # React components
├── data/            # Mock data
└── lib/             # TypeScript types
```

## Next Steps

- Read `README.md` for detailed documentation
- Read `DEPLOYMENT.md` for deployment options
- Read `PROJECT_SUMMARY.md` for technical details

## Support

For issues or questions:
1. Check documentation files
2. Review code comments
3. Check console for errors

## Features Overview

### Plagiarism Checker
- Paste text up to word limit
- Get instant plagiarism report
- See matching sources
- View similarity scores

### Citation Generator
- Choose from 10 citation styles
- Enter URL, DOI, ISBN, or custom text
- Auto-generate formatted citation
- Copy with one click

### AI Text Enhancer
- Rewrite for clarity
- Summarize long text
- Expand ideas
- Simplify language
- Change to professional tone
- Change to casual tone

### Grammar Checker
- Detect spelling errors
- Find grammar mistakes
- Identify punctuation issues
- Get style suggestions
- See severity levels

### Essay Checker
- Readability analysis
- Grammar score
- Structure evaluation
- Overall quality score
- Actionable suggestions

### AI Detector
- AI probability percentage
- Human probability percentage
- Detailed analysis
- Visual probability meters
- Important disclaimers

Enjoy using Plagly Clone!
