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

    // Simulate essay checking
    await new Promise(resolve => setTimeout(resolve, 2000));

    const analysis = analyzeEssay(text);

    const result = {
      id: Date.now().toString(),
      text,
      readabilityScore: analysis.readabilityScore,
      grammarScore: analysis.grammarScore,
      structureScore: analysis.structureScore,
      overallScore: analysis.overallScore,
      suggestions: analysis.suggestions,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Essay check failed' },
      { status: 500 }
    );
  }
}

function analyzeEssay(text: string) {
  const wordCount = text.split(/\s+/).filter((w: string) => w.length > 0).length;
  const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const paragraphCount = text.split(/\n\n+/).filter(p => p.trim().length > 0).length;
  const avgSentenceLength = wordCount / sentenceCount;

  // Readability score
  let readabilityScore = 70;
  if (avgSentenceLength > 15 && avgSentenceLength < 25) {
    readabilityScore += 15;
  } else if (avgSentenceLength < 10) {
    readabilityScore -= 10;
  }

  // Grammar score (basic check)
  let grammarScore = 85;
  if (!text.endsWith('.') && !text.endsWith('!') && !text.endsWith('?')) {
    grammarScore -= 10;
  }
  if (text.match(/\b(their|there|they're)\b.*\b(their|there|they're)\b/gi)) {
    grammarScore -= 5;
  }

  // Structure score
  let structureScore = 75;
  if (paragraphCount >= 3) {
    structureScore += 10;
  }
  if (wordCount >= 300) {
    structureScore += 10;
  }

  const overallScore = Math.round((readabilityScore + grammarScore + structureScore) / 3);

  const suggestions = [];
  
  if (avgSentenceLength < 10) {
    suggestions.push('Consider combining some short sentences for better flow');
  }
  if (avgSentenceLength > 30) {
    suggestions.push('Some sentences are too long. Break them into shorter ones for clarity');
  }
  if (paragraphCount < 3) {
    suggestions.push('Add more paragraph breaks to improve structure and readability');
  }
  if (wordCount < 300) {
    suggestions.push('Expand your essay with more detailed explanations and examples');
  }
  if (!text.match(/\b(however|furthermore|moreover|therefore|consequently)\b/gi)) {
    suggestions.push('Use transition words to improve flow between ideas');
  }
  if (overallScore >= 80) {
    suggestions.push('Great work! Your essay demonstrates strong writing skills');
  }

  return {
    readabilityScore: Math.round(readabilityScore),
    grammarScore: Math.round(grammarScore),
    structureScore: Math.round(structureScore),
    overallScore,
    suggestions,
  };
}
