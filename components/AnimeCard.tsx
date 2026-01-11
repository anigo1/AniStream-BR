import React from 'react';
import { Anime } from '../types';

interface AnimeCardProps {
  anime: Anime;
  onClick: (anime: Anime) => void;
}

export const AnimeCard: React.FC<AnimeCardProps> = ({ anime, onClick }) => {
  return (
    <div 
      className="group relative cursor-pointer w-[160px] md:w-[200px] flex-shrink-0 transition-all duration-300 hover:z-10 hover:scale-105"
      onClick={() => onClick(anime)}
    >
      <div className="aspect-[2/3] w-full overflow-hidden rounded-lg shadow-md bg-slate-800">
        <img 
          src={anime.thumbnail} 
          alt={anime.title} 
          className="h-full w-full object-cover transition-transform duration-300 group-hover:brightness-110"
          loading="lazy"
        />
        {anime.dubbed && (
          <span className="absolute top-2 right-2 bg-anime-accent text-xs font-bold px-2 py-0.5 rounded text-white shadow-sm">
            DUB
          </span>
        )}
      </div>
      <div className="mt-2 px-1">
        <h3 className="text-sm md:text-base font-semibold text-slate-100 line-clamp-1 group-hover:text-anime-highlight transition-colors">
          {anime.title}
        </h3>
        <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
          <span>{anime.year}</span>
          <span className="w-1 h-1 bg-slate-500 rounded-full"></span>
          <span className="text-yellow-400 flex items-center gap-0.5">
            ★ {anime.rating}
          </span>
        </div>
      </div>
    </div>
  );
};