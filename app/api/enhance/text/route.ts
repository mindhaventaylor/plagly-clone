import { NextRequest, NextResponse } from 'next/server';
import { EnhancementType } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { text, type, language = 'en' } = await request.json();

    if (!text || !type) {
      return NextResponse.json(
        { error: 'Text and enhancement type are required' },
        { status: 400 }
      );
    }

    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const enhancedText = enhanceText(text, type as EnhancementType);

    const result = {
      id: Date.now().toString(),
      originalText: text,
      enhancedText,
      type: type as EnhancementType,
      language,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: 'Text enhancement failed' },
      { status: 500 }
    );
  }
}

function enhanceText(text: string, type: EnhancementType): string {
  switch (type) {
    case 'rewrite':
      return rewriteText(text);
    case 'summarize':
      return summarizeText(text);
    case 'expand':
      return expandText(text);
    case 'simplify':
      return simplifyText(text);
    case 'professional':
      return makeProfessional(text);
    case 'casual':
      return makeCasual(text);
    default:
      return text;
  }
}

function rewriteText(text: string): string {
  const variations = [
    `An alternative perspective on this content suggests: ${text.replace(/\./g, '; additionally,')}`,
    `Rephrasing the original idea: ${text.split('.')[0]}, which demonstrates ${text.split('.').slice(1).join('. ')}`,
    `This concept can be restated as follows: ${text}`,
  ];
  return variations[Math.floor(Math.random() * variations.length)];
}

function summarizeText(text: string): string {
  const sentences = text.split('.').filter(s => s.trim().length > 0);
  if (sentences.length <= 2) return text;
  return sentences.slice(0, Math.ceil(sentences.length / 2)).join('. ') + '.';
}

function expandText(text: string): string {
  const expanded = text.split('.').map(sentence => {
    if (sentence.trim().length === 0) return '';
    return `${sentence.trim()}. This point is particularly important because it demonstrates the fundamental principles underlying the concept. Furthermore, it provides valuable insights into the broader implications of the subject matter.`;
  }).join(' ');
  return expanded;
}

function simplifyText(text: string): string {
  return text
    .replace(/furthermore|moreover|additionally/gi, 'also')
    .replace(/consequently|therefore|thus/gi, 'so')
    .replace(/utilize|employ/gi, 'use')
    .replace(/demonstrate|illustrate/gi, 'show')
    .replace(/commence|initiate/gi, 'start')
    .replace(/terminate|conclude/gi, 'end');
}

function makeProfessional(text: string): string {
  return text
    .replace(/\b(good|nice|great)\b/gi, 'excellent')
    .replace(/\b(bad|poor)\b/gi, 'suboptimal')
    .replace(/\b(think|believe)\b/gi, 'consider')
    .replace(/\b(get|got)\b/gi, 'obtain')
    .replace(/\b(use)\b/gi, 'utilize')
    .replace(/\b(show)\b/gi, 'demonstrate')
    .split('.')
    .map(s => s.trim().length > 0 ? s.trim().charAt(0).toUpperCase() + s.trim().slice(1) + '.' : '')
    .join(' ');
}

function makeCasual(text: string): string {
  return text
    .replace(/\b(utilize|employ)\b/gi, 'use')
    .replace(/\b(demonstrate|illustrate)\b/gi, 'show')
    .replace(/\b(obtain|acquire)\b/gi, 'get')
    .replace(/\b(consider)\b/gi, 'think')
    .replace(/furthermore|moreover/gi, 'also')
    .replace(/however/gi, 'but')
    .replace(/\b(commence)\b/gi, 'start');
}
