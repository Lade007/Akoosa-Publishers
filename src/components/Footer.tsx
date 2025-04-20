import React from 'react';
import { BookOpen, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <BookOpen className="h-6 w-6 text-amber-400" />
              <span className="ml-2 text-xl font-serif font-bold">Akoosa Publishers</span>
            </div>
            <p className="text-blue-200 mb-4">
              Bringing African stories to the world through exceptional publishing since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-blue-200 hover:text-amber-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-amber-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-amber-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-blue-200 hover:text-amber-400 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Home</a></li>
              <li><a href="#books" className="text-blue-200 hover:text-white transition-colors">Books</a></li>
              <li><a href="#featured" className="text-blue-200 hover:text-white transition-colors">Featured</a></li>
              <li><a href="#about" className="text-blue-200 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-blue-200 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Fiction</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Non-Fiction</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Educational</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Children's Books</a></li>
              <li><a href="#" className="text-blue-200 hover:text-white transition-colors">New Releases</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-serif font-bold text-lg mb-4">Subscribe</h3>
            <p className="text-blue-200 mb-4">
              Join our newsletter to receive updates on new releases and special offers.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-blue-800 text-white px-4 py-2 rounded-l-md focus:outline-none placeholder-blue-300"
              />
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-blue-900 font-medium px-4 py-2 rounded-r-md transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-300">
          <p>&copy; {currentYear} Akoos Publishers Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;