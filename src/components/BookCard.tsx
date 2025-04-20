import React, { useState } from 'react';
import { Book } from '../types';
import { ExternalLink } from 'lucide-react';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <div 
      className="group relative rounded-lg overflow-hidden shadow-md bg-white transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={book.coverImage} 
          alt={`Cover of ${book.title}`} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay with book details on hover */}
        <div 
          className={`absolute inset-0 bg-blue-900/90 p-4 flex flex-col justify-between transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div>
            <h3 className="text-lg font-serif font-bold text-white">{book.title}</h3>
            <p className="text-sm text-amber-300 mb-2">by {book.author}</p>
            <p className="text-sm text-white/90 line-clamp-6">{book.description}</p>
          </div>
          
          <div className="mt-4">
            <div className="flex justify-between items-center mb-3">
              <span className="text-white font-bold text-lg">{formatPrice(book.price)}</span>
              <span className="bg-amber-500 text-xs text-blue-900 font-bold px-2 py-1 rounded">
                {book.category}
              </span>
            </div>
            
            <a 
              href={book.salesLink} 
              className="block w-full bg-white text-blue-900 text-center py-2 rounded font-medium hover:bg-amber-500 transition-colors duration-300 flex items-center justify-center gap-1"
            >
              Buy Now <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      
      {/* Book info when not hovered */}
      <div className="p-4">
        <h3 className="font-serif font-bold text-gray-800">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
        <p className="font-bold text-blue-800">{formatPrice(book.price)}</p>
      </div>
    </div>
  );
};

export default BookCard;