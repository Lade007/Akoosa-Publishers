import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookGrid from './components/BookGrid';
import FeaturedBooks from './components/FeaturedBooks';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { books } from './data/books';

function App() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <Hero />
      <BookGrid books={books} />
      <FeaturedBooks books={books} />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;