import React from 'react';
import { Book } from '../types';
import { ArrowRight } from 'lucide-react';

interface FeaturedBooksProps {
  books: Book[];
}

const FeaturedBooks: React.FC<FeaturedBooksProps> = ({ books }) => {
  const featuredBooks = books.filter(book => book.featured);
  
  if (featuredBooks.length === 0) return null;
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <section id="featured" className="py-16 bg-blue-800 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-12">
          Featured Titles
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredBooks.map(book => (
            <div key={book.id} className="bg-blue-900/50 rounded-lg overflow-hidden flex flex-col md:flex-row">
              <div className="md:w-1/3 h-64 md:h-auto">
                <img 
                  src={book.coverImage} 
                  alt={`Cover of ${book.title}`} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6 md:w-2/3 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-2">{book.title}</h3>
                  <p className="text-amber-300 mb-4">by {book.author}</p>
                  <p className="text-white/80 mb-4">{book.description}</p>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-2xl font-bold text-amber-300">{formatPrice(book.price)}</span>
                  <a 
                    href={book.salesLink} 
                    className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-blue-900 font-medium py-2 px-4 rounded transition-colors"
                  >
                    Buy Now <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBooks;