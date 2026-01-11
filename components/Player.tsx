import React, { useState, useEffect } from 'react';
import { Anime, Episode } from '../types';
import { Button } from './Button';

interface PlayerProps {
  anime: Anime;
  onBack: () => void;
}

// Mock Episodes
const generateEpisodes = (animeId: string): Episode[] => {
  return Array.from({ length: 12 }, (_, i) => ({
    id: `${animeId}-ep-${i + 1}`,
    title: `Episódio ${i + 1}`,
    number: i + 1,
    thumbnail: `https://picsum.photos/seed/${animeId}${i}/300/170`,
    duration: "24m",
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  }));
};

export const Player: React.FC<PlayerProps> = ({ anime, onBack }) => {
  const [episodes] = useState<Episode[]>(generateEpisodes(anime.id));
  const [currentEpisode, setCurrentEpisode] = useState<Episode>(episodes[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Reset play state when episode changes
    setIsPlaying(true);
  }, [currentEpisode]);

  return (
    <div className="min-h-screen bg-anime-base flex flex-col pt-16">
      {/* Video Container */}
      <div className="w-full bg-black aspect-video relative group">
        <video 
          key={currentEpisode.id}
          src={currentEpisode.videoUrl}
          controls
          autoPlay={isPlaying}
          className="w-full h-full object-contain"
          poster={anime.cover}
        >
          Seu navegador não suporta a tag de vídeo.
        </video>
        
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 z-20 bg-black/50 p-2 rounded-full text-white hover:bg-black/80 transition-colors"
        >
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
      </div>

      {/* Info & Playlist */}
      <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Left: Info */}
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {anime.title}
            </h1>
            <h2 className="text-xl text-anime-highlight mb-4">
              {currentEpisode.number}. {currentEpisode.title}
            </h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {anime.description}
            </p>
            
            <div className="flex gap-4 mb-8">
              <Button variant="secondary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
                </svg>
                Compartilhar
              </Button>
              <Button variant="secondary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Salvar
              </Button>
            </div>
          </div>

          {/* Right: Episodes List */}
          <div className="w-full md:w-96 bg-anime-surface rounded-xl overflow-hidden flex flex-col max-h-[500px]">
            <div className="p-4 border-b border-slate-700 bg-slate-800">
              <h3 className="font-bold text-lg text-white">Próximos Episódios</h3>
            </div>
            <div className="overflow-y-auto flex-1 p-2 space-y-2 custom-scrollbar">
              {episodes.map(ep => (
                <div 
                  key={ep.id}
                  onClick={() => setCurrentEpisode(ep)}
                  className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                    currentEpisode.id === ep.id 
                    ? 'bg-anime-accent/20 border border-anime-accent/50' 
                    : 'hover:bg-slate-700/50'
                  }`}
                >
                  <div className="relative w-32 aspect-video bg-black rounded overflow-hidden flex-shrink-0">
                    <img src={ep.thumbnail} alt={ep.title} className="w-full h-full object-cover opacity-80" />
                    <span className="absolute bottom-1 right-1 text-[10px] bg-black/80 px-1 rounded text-white">
                      {ep.duration}
                    </span>
                    {currentEpisode.id === ep.id && (
                       <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                            <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.348c1.295.712 1.295 2.573 0 3.285L7.28 19.991c-1.25.687-2.779-.217-2.779-1.643V5.653z" clipRule="evenodd" />
                          </svg>
                       </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <span className="text-xs text-slate-400 font-medium">Episódio {ep.number}</span>
                    <h4 className="text-sm text-slate-200 line-clamp-2">{ep.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};