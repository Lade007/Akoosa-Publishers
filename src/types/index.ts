export interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  description: string;
  price: number;
  category: string;
  featured?: boolean;
  salesLink: string;
}

export type BookCategory = 'all' | 'fiction' | 'non-fiction' | 'educational' | 'children';