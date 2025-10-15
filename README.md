#  Podium Test

Un composant React moderne et réutilisable pour afficher un podium visuel des meilleures entités.

## Fonctionnalités

- **Design moderne** : Dégradés, ombres, animations fluides
- **Responsive** : S'adapte parfaitement aux mobiles et écrans larges
- **TypeScript** : Typage complet pour une meilleure DX
- **Optimisé** : Léger et performant
- **Réutilisable** : Facile à intégrer dans d'autres projets

##  Démarrage rapide

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <votre-repo>
cd podium-test

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur.

### Scripts disponibles

```bash
npm run dev      # Serveur de développement
npm run build    # Build de production
npm run preview  # Aperçu du build
npm run lint     # Linter ESLint
```

## Utilisation du composant

```tsx
import Podium, { PodiumItem } from './components/Podium';

const items: PodiumItem[] = [
  { name: "Bitcoin", score: 98, image: "https://example.com/bitcoin.png" },
  { name: "Ethereum", score: 95, image: "https://example.com/ethereum.png" },
  { name: "Solana", score: 92, image: "https://example.com/solana.png" },
];

function MyApp() {
  return <Podium items={items} />;
}
```

### Interface PodiumItem

```typescript
interface PodiumItem {
  name: string;    // Nom de l'entité
  score: number;    // Score (trié automatiquement)
  image: string;    // URL de l'image
}
```

##  Personnalisation

Le composant utilise TailwindCSS et peut être facilement personnalisé :

- **Couleurs** : Modifiez les classes dans `src/components/Podium.tsx`
- **Animations** : Ajustez les classes d'animation Tailwind
- **Layout** : Changez les classes responsive

### Build 

```bash
npm run build
# Le dossier 'dist' contient les fichiers de production
```

## Stack technique

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool rapide
- **TailwindCSS** - Framework CSS
- **ESLint** - Linting

## Structure du projet

```
src/
├── components/
│   └── Podium.tsx          # Composant principal
├── App.tsx                 # Application principale
├── main.tsx               # Point d'entrée
└── index.css              # Styles globaux
```

## Fonctionnalités du Podium

- **Tri automatique** : Les éléments sont triés par score décroissant
- **Top 3** : Affiche automatiquement les 3 meilleurs
- **Design responsive** : Layout adaptatif mobile/desktop
- **Animations** : Bounce sur le 1er, effets visuels
- **Badges** : Indicateurs #1, #2, #3
- **Gestion des cas limites** : Affiche des placeholders si < 3 éléments



## Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

-
