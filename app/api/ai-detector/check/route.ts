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

    // Simulate AI detection
    await new Promise(resolve => setTimeout(resolve, 2000));

    const analysis = analyzeText(text);

    const result = {
      id: Date.now().toString(),
      text,
      aiProbability: analysis.aiProbability,
      humanProbability: analysis.humanProbability,
      analysis: analysis.explanation,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'AI detection failed' },
      { status: 500 }
    );
  }
}

function analyzeText(text: string) {
  // Mock AI detection based on text characteristics
  const wordCount = text.split(/\s+/).length;
  const avgWordLength = text.replace(/\s/g, '').length / wordCount;
  const sentenceCount = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
  const avgSentenceLength = wordCount / sentenceCount;

  // More uniform characteristics suggest AI
  let aiScore = 50;

  // Very consistent sentence length suggests AI
  if (avgSentenceLength > 15 && avgSentenceLength < 25) {
    aiScore += 15;
  }

  // Moderate vocabulary complexity suggests AI
  if (avgWordLength > 5 && avgWordLength < 7) {
    aiScore += 10;
  }

  // Perfect punctuation suggests AI
  if (text.match(/[.!?]$/)) {
    aiScore += 5;
  }

  // Lack of personal pronouns suggests AI
  if (!text.match(/\b(I|me|my|we|our)\b/gi)) {
    aiScore += 10;
  }

  // Formal language suggests AI
  if (text.match(/\b(furthermore|moreover|consequently|therefore)\b/gi)) {
    aiScore += 10;
  }

  aiScore = Math.min(95, Math.max(5, aiScore + (Math.random() * 20 - 10)));
  const humanScore = 100 - aiScore;

  let explanation = '';
  if (aiScore > 70) {
    explanation = 'This text shows high characteristics of AI-generated content, including consistent sentence structure, formal language patterns, and uniform complexity. However, this is not definitive proof.';
  } else if (aiScore > 40) {
    explanation = 'This text shows mixed characteristics. It may be AI-generated with human editing, or human-written with formal structure. Further analysis recommended.';
  } else {
    explanation = 'This text shows strong characteristics of human writing, including natural variations in sentence structure, personal voice, and typical human writing patterns.';
  }

  return {
    aiProbability: Math.round(aiScore),
    humanProbability: Math.round(humanScore),
    explanation,
  };
}
