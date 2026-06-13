export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Monday

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  pages: number;
  publishedYear: number;
  isbn: string;
  coverUrl: string;
  description: string;
}

export interface Lesson {
  id: string;
  bookId: string;
  number: number; // 1–7
  title: string;
  description: string;
  keyTakeaway: string;
  difficulty: Difficulty;
  tags: string[];
  estimatedReadTime: number; // in minutes
}

export interface CalendarEntry {
  id: string;
  lessonId: string;
  bookId: string;
  dayOfWeek: DayOfWeek;
  scheduledDate: string; // ISO date string
  completed: boolean;
  timeOfDay: TimeOfDay;
}

export interface ExtractionResult {
  book: Book;
  lessons: Lesson[];
}
