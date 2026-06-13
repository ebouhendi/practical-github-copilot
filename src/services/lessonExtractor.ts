import type { ExtractionResult, Lesson } from '../types';
import { books, genericBook } from '../data/books';
import { allLessons, genericLessons } from '../data/lessons';

/** Simple fuzzy match: case-insensitive, ignores articles */
function normalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/^(the|a|an)\s+/i, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();
}

function matchScore(title: string, query: string): number {
  const t = normalize(title);
  const q = normalize(query);
  if (t === q) return 1;
  if (t.includes(q) || q.includes(t)) return 0.8;
  const words = q.split(' ');
  const matchedWords = words.filter((w) => t.includes(w));
  return matchedWords.length / words.length;
}

/**
 * Simulated lesson extraction service.
 * Fuzzy-matches the book title against stubs and returns 7 lessons after a delay.
 */
export async function extractLessons(bookTitle: string): Promise<ExtractionResult> {
  // Simulate network / AI delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  if (!bookTitle.trim()) {
    throw new Error('Please enter a book title.');
  }

  // Find best matching book
  let bestBook = genericBook;
  let bestScore = 0;

  for (const book of books) {
    const score = matchScore(book.title, bookTitle);
    if (score > bestScore) {
      bestScore = score;
      bestBook = book;
    }
  }

  // Only use the matched book if score exceeds threshold
  const MATCH_THRESHOLD = 0.4;
  if (bestScore < MATCH_THRESHOLD) {
    // Return generic lessons, but use the entered title as the book name
    const fallbackBook = {
      ...genericBook,
      title: bookTitle.trim(),
    };
    const lessons: Lesson[] = genericLessons.map((l) => ({
      ...l,
      bookId: fallbackBook.id,
    }));
    return { book: fallbackBook, lessons };
  }

  const lessons = allLessons.filter((l) => l.bookId === bestBook.id);
  return { book: bestBook, lessons };
}
