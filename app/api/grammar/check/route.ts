import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    // Simulate grammar checking
    await new Promise(resolve => setTimeout(resolve, 1500));

    const issues = detectGrammarIssues(text);
    const score = Math.max(0, 100 - (issues.length * 5));

    const result = {
      id: Date.now().toString(),
      text,
      issues,
      score,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Grammar check failed' },
      { status: 500 }
    );
  }
}

function detectGrammarIssues(text: string) {
  const issues = [];

  // Check for common issues (mock detection)
  if (text.includes('their') && text.includes('going')) {
    const pos = text.indexOf('their');
    issues.push({
      type: 'grammar',
      message: 'Consider using "they\'re" instead of "their" if you mean "they are"',
      position: { start: pos, end: pos + 5 },
      suggestions: ["they're"],
      severity: 'medium',
    });
  }

  if (text.includes('its') && text.includes('it is')) {
    const pos = text.indexOf('its');
    issues.push({
      type: 'grammar',
      message: 'Use "it\'s" when you mean "it is"',
      position: { start: pos, end: pos + 3 },
      suggestions: ["it's"],
      severity: 'medium',
    });
  }

  if (!text.endsWith('.') && !text.endsWith('!') && !text.endsWith('?')) {
    issues.push({
      type: 'punctuation',
      message: 'Missing ending punctuation',
      position: { start: text.length - 1, end: text.length },
      suggestions: ['.', '!', '?'],
      severity: 'low',
    });
  }

  if (text.split(' ').some((word: string) => word.length > 20)) {
    const longWordIndex = text.indexOf(text.split(' ').find((w: string) => w.length > 20) || '');
    issues.push({
      type: 'style',
      message: 'Consider breaking up very long words',
      position: { start: longWordIndex, end: longWordIndex + 20 },
      suggestions: ['Break into smaller parts'],
      severity: 'low',
    });
  }

  if (text.match(/\b(very|really|quite)\s+\w+/gi)) {
    const matches = text.matchAll(/\b(very|really|quite)\s+\w+/gi);
    for (const match of matches) {
      issues.push({
        type: 'style',
        message: 'Consider using a stronger word instead of intensifiers',
        position: { start: match.index || 0, end: (match.index || 0) + match[0].length },
        suggestions: ['Use a more specific adjective'],
        severity: 'low',
      });
    }
  }

  return issues;
}
