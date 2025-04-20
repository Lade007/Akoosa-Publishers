import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-r from-blue-900 to-blue-700 pt-16 flex flex-col justify-center">
      <div className="container mx-auto px-4 py-12 md:py-16 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight">
            Discover the World Through Our Books
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
            Akoosa Publishers Ltd brings you captivating stories, educational content, and insightful non-fiction from Africa's finest authors.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a 
              href="#books" 
              className="bg-amber-500 hover:bg-amber-600 text-blue-900 font-medium py-3 px-8 rounded-md transition-all transform hover:scale-105 shadow-lg"
            >
              Browse Books
            </a>
            <a 
              href="#featured" 
              className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-medium py-3 px-8 rounded-md transition-all"
            >
              Featured Titles
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce">
        <a href="#books" className="text-white/80 hover:text-white transition-colors">
          <ArrowDown className="h-8 w-8" />
        </a>
      </div>
      
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/2908984/pexels-photo-2908984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
    </section>
  );
};

export default Hero;