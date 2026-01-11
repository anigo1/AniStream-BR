import React from 'react';
import { Anime } from '../types';
import { Button } from './Button';

interface HeroProps {
  featured: Anime;
  onPlay: (anime: Anime) => void;
}

export const Hero: React.FC<HeroProps> = ({ featured, onPlay }) => {
  return (
    <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={featured.cover} 
          alt={featured.title} 
          className="w-full h-full object-cover object-center"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-anime-base via-anime-base/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-anime-base via-anime-base/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 md:px-6 flex flex-col justify-end pb-12 md:pb-20">
        <div className="max-w-2xl animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30 mb-4">
            Em Alta 🔥
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight drop-shadow-lg">
            {featured.title}
          </h1>
          
          <div className="flex items-center gap-4 text-sm md:text-base text-slate-300 mb-6">
            <span className="text-green-400 font-bold">{featured.rating * 10}% Relevância</span>
            <span>{featured.year}</span>
            <span className="border border-slate-600 px-1 rounded text-xs">14+</span>
            <span>{featured.genres.slice(0, 3).join(', ')}</span>
          </div>

          <p className="text-slate-300 mb-8 line-clamp-3 md:line-clamp-none text-sm md:text-lg max-w-xl drop-shadow-md">
            {featured.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Button onClick={() => onPlay(featured)} className="h-12 px-8 text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
              </svg>
              Assistir Agora
            </Button>
            <Button variant="secondary" className="h-12 px-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Minha Lista
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
