import Podium, { PodiumItem } from './components/Podium';

// Données d'exemple pour tester le composant
const tokens: PodiumItem[] = [
  { 
    name: "Bitcoin", 
    score: 98, 
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/2048px-Bitcoin.svg.png",
    url: "https://bitcoin.org",
    hoverText: "La première cryptomonnaie décentralisée, créée en 2009 par Satoshi Nakamoto"
  },
  { 
    name: "Ethereum", 
    score: 95, 
    image: "https://images.seeklogo.com/logo-png/40/1/ethereum-logo-png_seeklogo-407463.png",
    url: "https://ethereum.org",
    hoverText: "Plateforme blockchain pour les contrats intelligents et les applications décentralisées"
  },
  { 
    name: "Solana", 
    score: 92, 
    image: "https://images.seeklogo.com/logo-png/42/2/solana-sol-logo-png_seeklogo-423095.png",
    url: "https://solana.com",
    hoverText: "Blockchain haute performance pour les applications décentralisées et DeFi"
  },
  { 
    name: "Cardano", 
    score: 88, 
    image: "https://cryptologos.cc/logos/cardano-ada-logo.png",
    url: "https://cardano.org",
    hoverText: "Blockchain de troisième génération pour les contrats intelligents durables"
  },
  { 
    name: "Polkadot", 
    score: 85, 
    image: "https://cryptologos.cc/logos/polkadot-new-dot-logo.png",
    url: "https://polkadot.network",
    hoverText: "Réseau multi-chaînes pour l'interopérabilité des blockchains"
  },
  { 
    name: "Chainlink", 
    score: 82, 
    image: "https://cryptologos.cc/logos/chainlink-link-logo.png",
    url: "https://chain.link",
    hoverText: "Réseau d'oracles décentralisés pour connecter les blockchains aux données du monde réel"
  }
];

const HLProtocol: PodiumItem[] = [
  { 
    name: "HyperSwap", 
    score: 90, 
    image: "https://icons.llamao.fi/icons/protocols/hyperswap?w=48&h=48",
    url: "https://app.hyperswap.exchange/#/swap",
    hoverText: "Plateforme d'échange décentralisée sur Hyperliquid"
  },
  { 
    name: "HyperLend", 
    score: 95, 
    image: "https://icons.llamao.fi/icons/protocols/hyperlend?w=48&h=48",
    url: "https://hyperlend.finance/dashboard",
    hoverText: "Protocole de prêt et d'emprunt sur Hyperliquid"
  },
  { 
    name: "Kinetiq", 
    score: 92, 
    image: "https://icons.llamao.fi/icons/protocols/kinetiq?w=48&h=48",
    url: "https://kinetiq.xyz",
    hoverText: "Plateforme de staking sur Hyperliquid"
  },
  
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 crypto-text-gradient">
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Composant React réutilisable pour afficher un podium visuel des meilleures entités
          </p>
        </header>

        <div className="space-y-20">
          <section>
            <Podium 
              items={tokens} 
              title="Top Cryptomonnaies"
              subtitle="Les cryptomonnaies les plus performantes du marché"
            />
          </section>

          <section>
            <Podium 
              items={HLProtocol} 
              title="Top Protocoles"
              subtitle="Les protocoles avec le plus de TVL"
            />
          </section>

          
        </div>
      </div>
    </div>
  );
}

export default App;
