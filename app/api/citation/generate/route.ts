import { NextRequest, NextResponse } from 'next/server';
import citationStyles from '@/data/citation-styles.json';
import { CitationStyle, SourceType, CitationMetadata } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const { style, sourceType, sourceInput } = await request.json();

    if (!style || !sourceType || !sourceInput) {
      return NextResponse.json(
        { error: 'Style, source type, and source input are required' },
        { status: 400 }
      );
    }

    // Simulate metadata extraction
    await new Promise(resolve => setTimeout(resolve, 1500));

    const metadata = extractMetadata(sourceType, sourceInput);
    const formattedCitation = formatCitation(style, metadata);

    const citation = {
      id: Date.now().toString(),
      style: style as CitationStyle,
      sourceType: sourceType as SourceType,
      metadata,
      formattedCitation,
    };

    return NextResponse.json(citation);
  } catch (error) {
    return NextResponse.json(
      { error: 'Citation generation failed' },
      { status: 500 }
    );
  }
}

function extractMetadata(sourceType: string, input: string): CitationMetadata {
  // Mock metadata extraction
  const currentYear = new Date().getFullYear().toString();

  if (sourceType === 'URL') {
    return {
      title: 'Understanding Modern Web Development',
      author: 'Smith, John',
      year: currentYear,
      url: input,
      publisher: 'Tech Publications',
    };
  } else if (sourceType === 'DOI') {
    return {
      title: 'Advanced Research Methods in Computer Science',
      author: 'Johnson, Emily',
      year: currentYear,
      doi: input,
      publisher: 'Academic Press',
      volume: '25',
      issue: '3',
      pages: '145-167',
    };
  } else if (sourceType === 'ISBN') {
    return {
      title: 'Introduction to Data Science',
      author: 'Williams, Robert',
      year: currentYear,
      isbn: input,
      publisher: 'Science Publishers Inc.',
    };
  } else {
    // Text input
    return {
      title: 'Custom Source Document',
      author: 'Various Authors',
      year: currentYear,
      publisher: 'Independent Publication',
    };
  }
}

function formatCitation(style: string, metadata: CitationMetadata): string {
  const { title, author, year, url, doi, isbn, volume, issue, pages, publisher } = metadata;

  switch (style) {
    case 'APA':
      return `${author} (${year}). ${title}. ${publisher}.${url ? ` Retrieved from ${url}` : ''}`;
    
    case 'MLA':
      return `${author}. "${title}." ${publisher}, ${year}.${url ? ` Web. ${url}` : ''}`;
    
    case 'Chicago':
      return `${author}. "${title}." ${publisher}, ${year}.${url ? ` ${url}.` : ''}`;
    
    case 'Harvard':
      return `${author} (${year}) '${title}', ${publisher}.${url ? ` Available at: ${url}` : ''}`;
    
    case 'Vancouver':
      return `${author}. ${title}. ${publisher}; ${year}.${url ? ` Available from: ${url}` : ''}`;
    
    case 'IEEE':
      return `${author}, "${title}," ${publisher}, ${year}.${url ? ` [Online]. Available: ${url}` : ''}`;
    
    case 'AMA':
      return `${author}. ${title}. ${publisher}. ${year}.${url ? ` Available at: ${url}` : ''}`;
    
    case 'ACS':
      return `${author} ${title}; ${publisher}: ${year}.${url ? ` ${url}.` : ''}`;
    
    case 'OSCOLA':
      return `${author}, '${title}' (${publisher} ${year}).${url ? ` <${url}>` : ''}`;
    
    case 'CSE':
      return `${author}. ${year}. ${title}. ${publisher}.${url ? ` Available from: ${url}` : ''}`;
    
    default:
      return `${author} (${year}). ${title}. ${publisher}.`;
  }
}
