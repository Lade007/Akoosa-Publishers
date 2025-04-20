import React from 'react';
import { BookOpen, Bookmark, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-blue-900 mb-4">About Akoos Publishers Ltd</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Founded in 2010, Akoosa Publishers Ltd has been at the forefront of publishing exceptional African literature. 
            We are dedicated to amplifying diverse African voices and sharing our rich cultural heritage with the world 
            through high-quality books across multiple genres.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-800 mb-4">
              <BookOpen className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-blue-900 mb-2">Quality Publishing</h3>
            <p className="text-gray-600">
              We maintain the highest standards in editing, design, and production to create books of exceptional quality.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-800 mb-4">
              <Bookmark className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-blue-900 mb-2">Diverse Catalog</h3>
            <p className="text-gray-600">
              Our catalog spans fiction, non-fiction, educational materials, and children's books, catering to all ages and interests.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-800 mb-4">
              <Award className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-blue-900 mb-2">Award-Winning</h3>
            <p className="text-gray-600">
              Our publications have received numerous accolades and recognition for their literary excellence and cultural impact.
            </p>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-800 mb-4">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-serif font-bold text-blue-900 mb-2">Supporting Authors</h3>
            <p className="text-gray-600">
              We are committed to nurturing new talent and providing a platform for African authors to share their stories.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;