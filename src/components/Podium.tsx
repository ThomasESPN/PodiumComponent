import React from 'react';

export interface PodiumItem {
  name: string;
  score: number;
  image: string;
  url?: string;
  hoverText?: string;
}

interface PodiumProps {
  items: PodiumItem[];
  title?: string;
  subtitle?: string;
}

const Podium: React.FC<PodiumProps> = ({ items, title, subtitle }) => {
  // Trier les éléments par score décroissant et prendre les 3 premiers
  const topThree = items
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const handleItemClick = (item: PodiumItem | null) => {
    if (item?.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer');
    }
  };

  // Si moins de 3 éléments, compléter avec des éléments vides
  const podiumItems = [
    topThree[0] || null, // 1er
    topThree[1] || null, // 2e
    topThree[2] || null, // 3e
  ];

  const getPodiumClass = (position: number) => {
    switch (position) {
      case 1:
        return 'podium-gold';
      case 2:
        return 'podium-silver';
      case 3:
        return 'podium-bronze';
      default:
        return 'bg-gray-200';
    }
  };

  const getHeightClass = (position: number) => {
    switch (position) {
      case 1:
        return 'h-32 md:h-40';
      case 2:
        return 'h-24 md:h-32';
      case 3:
        return 'h-20 md:h-28';
      default:
        return 'h-16';
    }
  };

  const getBadgeClass = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-yellow-500 text-yellow-900';
      case 2:
        return 'bg-gray-300 text-gray-700';
      case 3:
        return 'bg-orange-400 text-orange-900';
      default:
        return 'bg-gray-400 text-gray-800';
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="crypto-card p-8 md:p-12 crypto-gradient crypto-glow h-[40rem] md:h-[44rem] flex flex-col">
        {title && (
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 crypto-text-gradient">
              {title}
            </h2>
            {subtitle && (
              <p className="text-center text-gray-400 text-lg">
                {subtitle}
              </p>
            )}
          </div>
        )}
        
        <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-6 h-64 md:h-72 flex-1">
          {/* 2ème place */}
          <div 
            className={`flex flex-col items-center order-2 md:order-1 group transition-all duration-300 hover:scale-105 ${podiumItems[1]?.url ? 'cursor-pointer' : ''}`}
            onClick={() => handleItemClick(podiumItems[1])}
          >
            {podiumItems[1] ? (
              <>
                <div className="relative mb-2">
                  <div>
                    <img
                      src={podiumItems[1].image}
                      alt={podiumItems[1].name}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-gray-600 shadow-lg object-cover mx-auto transition-all duration-300 group-hover:border-gray-400"
                    />
                    <div className={`absolute -top-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${getBadgeClass(2)} shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:shadow-gray-300/30`}>
                      #2
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-xl md:text-2xl text-white mb-2">{podiumItems[1].name}</h3>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl md:text-3xl font-bold text-white">{podiumItems[1].score}</span>
                      <span className="text-sm text-gray-400">pts</span>
                    </div>
                    <div className="mt-2">
                      <span className="positive-change px-3 py-1 rounded-full text-xs font-semibold">
                        +{Math.floor(Math.random() * 5 + 1)}.{Math.floor(Math.random() * 99)}%
                      </span>
                    </div>
                    {podiumItems[1].hoverText && (
                      <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm text-gray-300 bg-gray-800/80 px-3 py-2 rounded-lg backdrop-blur-sm">
                          {podiumItems[1].hoverText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500 text-sm">-</span>
              </div>
            )}
            
            <div className={`w-24 md:w-32 ${getHeightClass(2)} group-hover:h-32 group-hover:md:h-40 ${getPodiumClass(2)} rounded-t-xl shadow-2xl flex items-center justify-center border-2 border-gray-700 transition-all duration-300 group-hover:shadow-3xl group-hover:shadow-gray-300/40 group-hover:scale-105`}>
              <span className="text-gray-800 font-bold text-2xl md:text-3xl">2</span>
            </div>
          </div>

          {/* 1ère place */}
          <div 
            className={`flex flex-col items-center order-1 md:order-2 group transition-all duration-300 hover:scale-105 ${podiumItems[0]?.url ? 'cursor-pointer' : ''}`}
            onClick={() => handleItemClick(podiumItems[0])}
          >
            {podiumItems[0] ? (
              <>
                <div className="relative mb-2">
                  <div>
                    <img
                      src={podiumItems[0].image}
                      alt={podiumItems[0].name}
                      className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-yellow-400 shadow-2xl object-cover mx-auto transition-all duration-300 group-hover:border-yellow-300 group-hover:shadow-3xl group-hover:shadow-yellow-300/40"
                    />
                    <div className={`absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${getBadgeClass(1)} shadow-xl transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-yellow-300/40`}>
                      #1
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-2xl md:text-3xl text-white mb-3">{podiumItems[0].name}</h3>
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <span className="text-3xl md:text-4xl font-bold text-white">{podiumItems[0].score}</span>
                      <span className="text-lg text-gray-400">pts</span>
                    </div>
                    <div className="mt-2">
                      <span className="positive-change px-4 py-2 rounded-full text-sm font-bold">
                        +{Math.floor(Math.random() * 8 + 2)}.{Math.floor(Math.random() * 99)}%
                      </span>
                    </div>
                    {podiumItems[0].hoverText && (
                      <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm text-gray-300 bg-gray-800/80 px-3 py-2 rounded-lg backdrop-blur-sm">
                          {podiumItems[0].hoverText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500 text-sm">-</span>
              </div>
            )}
            
            <div className={`w-28 md:w-36 ${getHeightClass(1)} group-hover:h-40 group-hover:md:h-48 ${getPodiumClass(1)} rounded-t-xl shadow-2xl flex items-center justify-center border-2 border-gray-700 transition-all duration-300 group-hover:shadow-3xl group-hover:shadow-yellow-300/50 group-hover:scale-105`}>
              <span className="text-gray-800 font-bold text-3xl md:text-4xl">1</span>
            </div>
          </div>

          {/* 3ème place */}
          <div 
            className={`flex flex-col items-center order-3 group transition-all duration-300 hover:scale-105 ${podiumItems[2]?.url ? 'cursor-pointer' : ''}`}
            onClick={() => handleItemClick(podiumItems[2])}
          >
            {podiumItems[2] ? (
              <>
                <div className="relative mb-2">
                  <div>
                    <img
                      src={podiumItems[2].image}
                      alt={podiumItems[2].name}
                      className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-gray-600 shadow-lg object-cover mx-auto transition-all duration-300 group-hover:border-orange-400"
                    />
                    <div className={`absolute -top-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${getBadgeClass(3)} shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:shadow-orange-300/30`}>
                      #3
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-xl md:text-2xl text-white mb-2">{podiumItems[2].name}</h3>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-2xl md:text-3xl font-bold text-white">{podiumItems[2].score}</span>
                      <span className="text-sm text-gray-400">pts</span>
                    </div>
                    <div className="mt-2">
                      <span className="positive-change px-3 py-1 rounded-full text-xs font-semibold">
                        +{Math.floor(Math.random() * 3 + 1)}.{Math.floor(Math.random() * 99)}%
                      </span>
                    </div>
                    {podiumItems[2].hoverText && (
                      <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm text-gray-300 bg-gray-800/80 px-3 py-2 rounded-lg backdrop-blur-sm">
                          {podiumItems[2].hoverText}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-gray-500 text-sm">-</span>
              </div>
            )}
            
            <div className={`w-24 md:w-32 ${getHeightClass(3)} group-hover:h-28 group-hover:md:h-36 ${getPodiumClass(3)} rounded-t-xl shadow-2xl flex items-center justify-center border-2 border-gray-700 transition-all duration-300 group-hover:shadow-3xl group-hover:shadow-orange-300/40 group-hover:scale-105`}>
              <span className="text-gray-800 font-bold text-2xl md:text-3xl">3</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Podium;
