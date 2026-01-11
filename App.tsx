import React, { useState } from 'react';
import { Anime, ViewState } from './types';
import { Hero } from './components/Hero';
import { AnimeCard } from './components/AnimeCard';
import { Player } from './components/Player';
import { GeminiSearch } from './components/GeminiSearch';

// Mock Data for "Home"
const MOCK_ANIMES: Anime[] = [
  {
    id: '1',
    title: 'Jujutsu Kaisen',
    thumbnail: 'https://picsum.photos/seed/jujutsu/400/600',
    cover: 'https://picsum.photos/seed/jujutsu-cover/1920/1080',
    description: 'Yuji Itadori é um estudante do ensino médio que engole um dedo amaldiçoado e se torna hospedeiro de Ryomen Sukuna, a maldição mais poderosa. Agora ele deve treinar para controlar esse poder e proteger os outros.',
    rating: 9.8,
    year: 2020,
    genres: ['Ação', 'Sobrenatural', 'Shounen'],
    dubbed: true
  },
  {
    id: '2',
    title: 'Demon Slayer',
    thumbnail: 'https://picsum.photos/seed/demon/400/600',
    cover: 'https://picsum.photos/seed/demon-cover/1920/1080',
    description: 'Tanjiro Kamado parte em uma jornada perigosa para encontrar uma cura para sua irmã Nezuko, que foi transformada em demônio, e vingar sua família.',
    rating: 9.9,
    year: 2019,
    genres: ['Ação', 'Fantasia', 'Histórico'],
    dubbed: true
  },
  {
    id: '3',
    title: 'Spy x Family',
    thumbnail: 'https://picsum.photos/seed/spy/400/600',
    cover: 'https://picsum.photos/seed/spy-cover/1920/1080',
    description: 'Um espião, uma assassina e uma telepata formam uma família falsa para uma missão, mas acabam desenvolvendo laços reais.',
    rating: 9.5,
    year: 2022,
    genres: ['Comédia', 'Ação', 'Slice of Life'],
    dubbed: true
  },
  {
    id: '4',
    title: 'Chainsaw Man',
    thumbnail: 'https://picsum.photos/seed/chainsaw/400/600',
    cover: 'https://picsum.photos/seed/chainsaw-cover/1920/1080',
    description: 'Denji é um jovem pobre que faz um pacto com seu demônio de estimação, Pochita, e revive como Chainsaw Man.',
    rating: 9.6,
    year: 2022,
    genres: ['Ação', 'Terror', 'Dark Fantasy'],
    dubbed: true
  },
  {
    id: '5',
    title: 'One Piece',
    thumbnail: 'https://picsum.photos/seed/onepiece/400/600',
    cover: 'https://picsum.photos/seed/onepiece-cover/1920/1080',
    description: 'Monkey D. Luffy e sua tripulação de piratas navegam pela Grand Line em busca do maior tesouro do mundo, o One Piece.',
    rating: 9.7,
    year: 1999,
    genres: ['Aventura', 'Fantasia', 'Shounen'],
    dubbed: true
  },
  {
    id: '6',
    title: 'Naruto Shippuden',
    thumbnail: 'https://picsum.photos/seed/naruto/400/600',
    cover: 'https://picsum.photos/seed/naruto-cover/1920/1080',
    description: 'Naruto retorna à vila de Konoha mais forte e determinado a resgatar seu amigo Sasuke das garras de Orochimaru.',
    rating: 9.4,
    year: 2007,
    genres: ['Ação', 'Ninja', 'Aventura'],
    dubbed: true
  },
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAnimeClick = (anime: Anime) => {
    setSelectedAnime(anime);
    setView(ViewState.PLAYER);
  };

  const handleBackToHome = () => {
    setSelectedAnime(null);
    setView(ViewState.HOME);
    setSearchQuery('');
  };

  const filteredAnimes = MOCK_ANIMES.filter(anime => 
    anime.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-anime-base text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-anime-base/90 backdrop-blur-md border-b border-slate-800 h-16 transition-all">
        <div className="container mx-auto px-4 h-full flex items-center justify-between gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={handleBackToHome}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-anime-accent to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-purple-500/20">
              A
            </div>
            <span className="text-xl font-bold tracking-tight text-white hidden md:block">
              AniStream<span className="text-anime-highlight">BR</span>
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400 group-focus-within:text-anime-accent transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Buscar animes..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (view !== ViewState.HOME) setView(ViewState.HOME);
              }}
              className="w-full bg-slate-800/50 border border-slate-700 rounded-full py-1.5 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:bg-slate-800 focus:border-anime-accent focus:ring-1 focus:ring-anime-accent transition-all"
            />
          </div>

          <div className="flex items-center gap-4 md:gap-6 flex-shrink-0">
            <button 
              onClick={() => {
                setView(ViewState.HOME);
                setSearchQuery('');
              }}
              className={`text-sm font-medium transition-colors hidden sm:block ${view === ViewState.HOME && !searchQuery ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Início
            </button>
            <button 
              onClick={() => setView(ViewState.SEARCH)}
              className={`text-sm font-medium transition-colors hidden sm:block ${view === ViewState.SEARCH ? 'text-white' : 'text-slate-400 hover:text-white'}`}
            >
              IA Recomendação
            </button>
            
            <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden cursor-pointer border border-slate-600">
              <img src="https://picsum.photos/seed/avatar/100/100" alt="Avatar" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16 min-h-screen">
        {view === ViewState.HOME && (
          <div className="animate-fade-in">
            {searchQuery ? (
              <div className="container mx-auto px-4 py-8">
                <h2 className="text-xl font-bold text-white mb-6">
                  Resultados para "{searchQuery}"
                </h2>
                {filteredAnimes.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                    {filteredAnimes.map(anime => (
                      <AnimeCard 
                        key={anime.id} 
                        anime={anime} 
                        onClick={handleAnimeClick} 
                      />
                    ))}
                  </div>
                ) : (
                   <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 mb-4 opacity-50">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
                      </svg>
                      <p className="text-lg">Nenhum anime encontrado</p>
                   </div>
                )}
              </div>
            ) : (
              <>
                <Hero featured={MOCK_ANIMES[0]} onPlay={handleAnimeClick} />
                
                <div className="container mx-auto px-4 py-8 md:py-12 -mt-20 relative z-10">
                  {/* Recent Section */}
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-anime-accent rounded-full"></span>
                    Populares no Brasil
                  </h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mb-12">
                    {MOCK_ANIMES.map(anime => (
                      <AnimeCard 
                        key={anime.id} 
                        anime={anime} 
                        onClick={handleAnimeClick} 
                      />
                    ))}
                  </div>

                  {/* Categories Section Mockup */}
                  <h2 className="text-xl md:text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-pink-500 rounded-full"></span>
                    Lançamentos Dublados
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
                    {MOCK_ANIMES.slice().reverse().map(anime => (
                      <AnimeCard 
                        key={`rev-${anime.id}`} 
                        anime={anime} 
                        onClick={handleAnimeClick} 
                      />
                    ))}
                  </div>

                </div>
              </>
            )}
          </div>
        )}

        {view === ViewState.PLAYER && selectedAnime && (
          <Player anime={selectedAnime} onBack={handleBackToHome} />
        )}

        {view === ViewState.SEARCH && (
          <div className="container mx-auto px-4 py-8 h-[calc(100vh-64px)]">
             <GeminiSearch />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;