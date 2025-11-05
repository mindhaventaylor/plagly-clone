import { NextRequest, NextResponse } from 'next/server';
import sources from '@/data/plagiarism-sources.json';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    const wordCount = text.split(/\s+/).filter((word: string) => word.length > 0).length;

    // Simulate plagiarism detection
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing time

    // Generate realistic mock results
    const numMatches = Math.floor(Math.random() * 3) + 1;
    const matches = [];

    for (let i = 0; i < numMatches; i++) {
      const source = sources[Math.floor(Math.random() * sources.length)];
      const textWords = text.split(' ');
      const matchLength = Math.min(Math.floor(Math.random() * 15) + 5, textWords.length);
      const startIndex = Math.floor(Math.random() * Math.max(1, textWords.length - matchLength));
      const matchedText = textWords.slice(startIndex, startIndex + matchLength).join(' ');

      matches.push({
        source: source.title,
        url: `https://${source.domain}/article/${Math.random().toString(36).substring(7)}`,
        matchedText: matchedText,
        similarity: Math.floor(Math.random() * 40) + 60, // 60-100%
      });
    }

    const overallScore = matches.length > 0
      ? Math.round(matches.reduce((sum, m) => sum + m.similarity, 0) / matches.length)
      : 0;

    const result = {
      id: Date.now().toString(),
      text,
      overallScore,
      matches,
      wordCount,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Plagiarism check failed' },
      { status: 500 }
    );
  }
}
