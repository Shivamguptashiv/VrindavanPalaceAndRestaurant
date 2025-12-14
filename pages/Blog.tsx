import React from 'react';
import { useData } from '../context/DataContext';
import { SectionHeading, Button } from '../components/UIComponents';
import { Calendar, User } from 'lucide-react';

export const Blog: React.FC = () => {
  const { posts } = useData();

  return (
    <div className="animate-fade-in pt-24 pb-20">
      <div className="bg-royal-900 text-white py-20 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Palace Journal</h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Stories of culture, cuisine, and heritage from Vrindavan.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div key={post.id} className="bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
              <div className="relative h-56 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-gold-500 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center text-xs text-slate-500 mb-3 space-x-4">
                  <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
                  <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {post.author}</span>
                </div>
                <h2 className="font-serif text-xl font-bold text-royal-900 mb-3">{post.title}</h2>
                <p className="text-slate-600 text-sm mb-6 flex-grow">{post.excerpt}</p>
                <Button variant="outline" size="sm" className="self-start">Read Article</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};