import type { Book } from '../types';

export const books: Book[] = [
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help / Productivity',
    pages: 320,
    publishedYear: 2018,
    isbn: '978-0735211292',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg',
    description:
      'An easy and proven way to build good habits and break bad ones through tiny, incremental changes.',
  },
  {
    id: 'deep-work',
    title: 'Deep Work',
    author: 'Cal Newport',
    genre: 'Productivity / Business',
    pages: 304,
    publishedYear: 2016,
    isbn: '978-1455586691',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg',
    description:
      'Rules for focused success in a distracted world — the ability to focus without distraction on cognitively demanding tasks.',
  },
  {
    id: 'lean-startup',
    title: 'The Lean Startup',
    author: 'Eric Ries',
    genre: 'Business / Entrepreneurship',
    pages: 336,
    publishedYear: 2011,
    isbn: '978-0307887894',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780307887894-L.jpg',
    description:
      'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.',
  },
  {
    id: 'think-grow-rich',
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    genre: 'Self-Help / Finance',
    pages: 238,
    publishedYear: 1937,
    isbn: '978-1585424337',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg',
    description:
      'The classic personal development book outlining 13 principles for achieving success.',
  },
  {
    id: 'mans-search-for-meaning',
    title: "Man's Search for Meaning",
    author: 'Viktor E. Frankl',
    genre: 'Psychology / Philosophy',
    pages: 200,
    publishedYear: 1946,
    isbn: '978-0807014271',
    coverUrl: 'https://covers.openlibrary.org/b/isbn/9780807014271-L.jpg',
    description:
      'A psychiatrist and Holocaust survivor explores the meaning of life through logotherapy.',
  },
];

export const genericBook: Book = {
  id: 'unknown',
  title: 'Unknown Book',
  author: 'Unknown Author',
  genre: 'General',
  pages: 0,
  publishedYear: 0,
  isbn: 'N/A',
  coverUrl: '',
  description: 'A book with valuable lessons to explore.',
};
