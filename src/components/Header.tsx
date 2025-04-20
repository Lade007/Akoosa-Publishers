import React from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <BookOpen className="h-8 w-8 text-blue-800" />
          <span className="ml-2 text-xl font-serif font-bold text-blue-900">Akoosa Publishers Ltd</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">Home</a>
          <a href="#books" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">Books</a>
          <a href="#featured" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">Featured</a>
          <a href="#about" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">About</a>
          <a href="#contact" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700 hover:text-blue-800 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-4 shadow-lg">
          <nav className="flex flex-col space-y-4">
            <a 
              href="#" 
              className="text-gray-700 hover:text-blue-800 transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </a>
            <a 
              href="#books" 
              className="text-gray-700 hover:text-blue-800 transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Books
            </a>
            <a 
              href="#featured" 
              className="text-gray-700 hover:text-blue-800 transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Featured
            </a>
            <a 
              href="#about" 
              className="text-gray-700 hover:text-blue-800 transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#contact" 
              className="text-gray-700 hover:text-blue-800 transition-colors font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;