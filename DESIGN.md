# Skalable — Design System

## Philosophie

Le site de Skalable doit inspirer **confiance et ambition**. Pas un site d'agence créative avec des effets partout — un site tech sérieux qui dit "cette boîte sait ce qu'elle fait". Penser Stripe, Linear, Vercel : dark, épuré, efficace.

---

## Palette de couleurs (Tailwind custom)

À ajouter dans `tailwind.config.js` :

```js
colors: {
  brand: {
    bg: '#0F172A',        // fond principal
    surface: '#1E293B',   // fond cards/sections
    border: '#334155',    // bordures
    blue: '#2563EB',      // accent principal
    'blue-light': '#3B82F6', // accent secondaire
    'blue-muted': '#1D4ED8', // accent foncé
    text: '#FFFFFF',      // texte principal
    muted: '#94A3B8',     // texte secondaire
    subtle: '#64748B',    // texte tertiaire
  }
}
```

---

## Typographie

```js
// tailwind.config.js
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
}
```

Import dans index.html ou index.css :
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Échelle typographique

| Usage | Classes Tailwind |
|-------|-----------------|
| Hero H1 | `text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight` |
| Section H2 | `text-3xl md:text-4xl font-semibold tracking-tight` |
| Card H3 | `text-xl font-semibold` |
| Corps | `text-base text-brand-muted leading-relaxed` |
| Surtitle | `text-xs font-medium tracking-widest uppercase text-brand-blue` |
| Badge | `text-xs font-medium px-3 py-1 rounded-full` |

---

## Composants UI

### Bouton primaire
```jsx
<button className="px-6 py-3 bg-brand-blue text-white font-medium rounded-lg hover:bg-brand-blue-light transition-colors duration-200">
  Voir nos formations
</button>
```

### Bouton secondaire (outline)
```jsx
<button className="px-6 py-3 border border-brand-border text-white font-medium rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors duration-200">
  Prendre RDV gratuit
</button>
```

### Card formation
```jsx
<div className="bg-brand-surface border border-brand-border rounded-2xl p-8 hover:border-brand-blue transition-colors duration-300">
  // contenu
</div>
```

### Card featured (mise en avant)
```jsx
<div className="bg-brand-surface border-2 border-brand-blue rounded-2xl p-8 relative">
  <span className="absolute -top-3 left-6 px-3 py-1 bg-brand-blue text-white text-xs font-medium rounded-full">
    Le plus populaire
  </span>
  // contenu
</div>
```

### Badge pill
```jsx
<span className="inline-flex items-center px-4 py-1.5 rounded-full border border-brand-border text-brand-muted text-sm">
  Formation · IA · Automatisation · Cybersécurité
</span>
```

### Checkmark list item
```jsx
<li className="flex items-start gap-3">
  <svg className="w-5 h-5 text-brand-blue mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
  <span className="text-brand-muted">Contenu de l'item</span>
</li>
```

---

## Logo SVG (barres ascendantes)

```jsx
const Logo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
    <rect x="2" y="22" width="6" height="8" rx="1.5" fill="#2563EB" opacity="0.5"/>
    <rect x="10" y="16" width="6" height="14" rx="1.5" fill="#2563EB" opacity="0.75"/>
    <rect x="18" y="10" width="6" height="20" rx="1.5" fill="#2563EB"/>
    <rect x="26" y="4" width="6" height="26" rx="1.5" fill="#3B82F6"/>
  </svg>
)
```

---

## Icônes de section

Utiliser **Lucide React** (`npm install lucide-react`) :

- IA & Productivité : `<Cpu />` ou `<Brain />`
- Automatisation : `<Workflow />` ou `<Settings2 />`
- Cybersécurité : `<Shield />` ou `<Lock />`
- Pratique : `<Zap />`
- Adapté : `<Target />`
- ROI : `<TrendingUp />`
- Expert : `<Award />`

---

## Animations

Utiliser **Framer Motion** (`npm install framer-motion`) pour :

### Fade + slide up à l'entrée (Hero)
```jsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0, y: 24 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: 'easeOut' }}
>
```

### Apparition au scroll (sections)
```jsx
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'

// Utiliser whileInView
<motion.div
  initial={{ opacity: 0, y: 32 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-100px' }}
  transition={{ duration: 0.5 }}
>
```

### Stagger pour les cards
```jsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } }
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

<motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
  {cards.map(card => (
    <motion.div variants={item} key={card.id}>...</motion.div>
  ))}
</motion.div>
```

---

## Effets décoratifs

### Glow bleu derrière les éléments featured
```css
/* Ajouter en CSS */
.glow-blue {
  box-shadow: 0 0 40px rgba(37, 99, 235, 0.15);
}
```

### Grille de fond (hero)
```jsx
// Pattern de points en background
<div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:32px_32px] opacity-30 pointer-events-none" />
```

### Séparateur de section
```jsx
<div className="h-px bg-gradient-to-r from-transparent via-brand-border to-transparent my-4" />
```

---

## Espacement des sections

Chaque section doit avoir :
```
py-24 md:py-32
```

Conteneur principal :
```
max-w-6xl mx-auto px-4 sm:px-6 lg:px-8
```

---

## Responsive breakpoints

| Breakpoint | Comportement |
|-----------|-------------|
| Mobile (<768px) | 1 colonne, menu hamburger, textes réduits |
| Tablet (768-1024px) | 2 colonnes pour les grids |
| Desktop (>1024px) | Layout full, 3 colonnes pour les cards |

---

## Anti-patterns à éviter

- Pas de fond blanc ou light mode
- Pas de gradients complexes multi-couleurs
- Pas d'ombres portées lourdes
- Pas de border-radius trop grand (max rounded-2xl)
- Pas de couleurs vives autres que le bleu brand
- Pas d'emoji dans l'UI (remplacer par des icônes SVG)
- Pas de texte centré pour les paragraphes longs (seulement pour les titres)
