# Skalable — Architecture technique (v3)

## Stack

| Outil | Usage |
|-------|-------|
| React 18 + Vite | Framework UI + build |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Lucide React | Icônes |
| React Hook Form | Formulaire contact |

---

## Installation

```bash
npm create vite@latest skalable-website -- --template react
cd skalable-website
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install framer-motion lucide-react react-hook-form
```

---

## Configuration Tailwind

```js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0F172A',
          surface: '#1E293B',
          border: '#334155',
          blue: '#2563EB',
          'blue-light': '#3B82F6',
          'blue-dark': '#1D4ED8',
          text: '#FFFFFF',
          muted: '#94A3B8',
          subtle: '#64748B',
        }
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] }
    },
  },
}
```

---

## Structure des fichiers

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── OffresEntreprise.jsx
│   │   ├── TarifsEntreprise.jsx
│   │   ├── OffresParticulier.jsx
│   │   ├── TarifsParticulier.jsx
│   │   ├── Pourquoi.jsx
│   │   ├── APropos.jsx
│   │   └── Contact.jsx
│   └── ui/
│       ├── Logo.jsx
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── Badge.jsx
│       ├── AudienceCard.jsx
│       └── SectionHeader.jsx
├── data/
│   ├── offres-entreprise.js
│   ├── tarifs-entreprise.js
│   ├── offres-particulier.js
│   ├── tarifs-particulier.js
│   └── config.js
├── App.jsx
└── main.jsx
```

---

## Données

### data/config.js
```js
export const CONFIG = {
  name: 'Skalable',
  slogan: 'On forme. Vous scalez.',
  email: 'contact@skalable.fr',
  emailEntreprise: 'entreprise@skalable.fr',
  emailParticulier: 'formation@skalable.fr',
  linkedin: 'https://www.linkedin.com/company/skalable-formation',
}
```

### data/offres-entreprise.js
```js
export const OFFRES_ENTREPRISE = [
  {
    id: 'automation',
    titre: 'Automatisation & No-Code',
    description: 'Connectez vos outils, éliminez les tâches manuelles et créez vos premiers workflows automatisés sans coder.',
    points: ['Make / Zapier / N8N', 'Connexion CRM email agenda', 'Workflows sur mesure', '5 automatisations clés PME'],
    duree: 'Journée complète',
    featured: true,
    badge: 'Le plus demandé',
    icon: 'Workflow',
  },
  {
    id: 'dev',
    titre: 'Développement & Intégrations',
    description: 'Des outils internes sur mesure : applications métier, connecteurs API et automatisations avancées.',
    points: ['Applications web sur mesure', 'Intégrations entre vos outils', 'APIs et connecteurs métier', 'Formation au résultat'],
    duree: 'Sur devis',
    featured: false,
    icon: 'Code2',
  },
  {
    id: 'cyber',
    titre: 'Cybersécurité Essentielle',
    description: 'Protégez votre entreprise et sensibilisez vos équipes aux bonnes pratiques cyber et RGPD.',
    points: ['Phishing / mots de passe / 2FA', 'RGPD simplifié', 'Audit de sécurité', 'Plan de réponse'],
    duree: 'Demi-journée',
    featured: false,
    icon: 'Shield',
  },
  {
    id: 'data',
    titre: 'Data & Reporting',
    description: 'Transformez vos données en tableaux de bord actionnables pour piloter en temps réel.',
    points: ['Tableaux de bord sur mesure', 'Reporting automatisé', 'Connexion sources de données', 'Formation indicateurs'],
    duree: 'Journée complète',
    featured: false,
    icon: 'BarChart3',
  },
]
```

### data/tarifs-entreprise.js
```js
export const TARIFS_ENTREPRISE = [
  {
    id: 'starter',
    nom: 'Starter',
    soustitre: 'Atelier découverte',
    prix: 'À partir de 490€',
    precision: 'Groupe jusqu\'à 10 personnes',
    duree: 'Demi-journée — 3h',
    items: ['1 thématique au choix', 'Support inclus', 'Ressources en ligne', '1 mois de suivi email'],
    featured: false,
    cta: 'Réserver',
  },
  {
    id: 'essentiel',
    nom: 'Essentiel',
    soustitre: 'Formation complète',
    prix: 'À partir de 890€',
    precision: 'Groupe jusqu\'à 10 personnes',
    duree: 'Journée complète — 7h',
    items: ['1 thématique au choix', 'Cas pratiques sur vos outils', 'Support + exercices', '3 mois de suivi', '1 session Q&R (1h)'],
    featured: true,
    badge: 'Recommandé',
    cta: 'Réserver',
  },
  {
    id: 'parcours',
    nom: 'Parcours',
    soustitre: 'Sur mesure',
    prix: 'Sur devis',
    precision: 'Adapté à vos besoins',
    duree: '3 à 5 jours',
    items: ['Multi-thématiques', 'Audit préalable', 'Contenu personnalisé', 'Suivi mensuel 3 mois', 'Éligible OPCO'],
    featured: false,
    cta: 'Nous contacter',
  },
]
```

### data/offres-particulier.js
```js
export const OFFRES_PARTICULIER = [
  {
    id: 'online',
    titre: 'Formation en ligne',
    description: 'Accédez à nos modules à votre rythme, depuis chez vous, sur la thématique de votre choix.',
    points: ['Vidéos + supports téléchargeables', 'Exercices pratiques', 'Accès illimité 6 mois', 'Communauté d\'apprenants'],
    format: 'En ligne',
    featured: false,
    badge: 'Flexible',
    icon: 'Monitor',
  },
  {
    id: 'solo',
    titre: 'Session individuelle',
    description: 'Une session dédiée avec un formateur expert, entièrement centrée sur vos objectifs.',
    points: ['3h de formation personnalisée', 'Cas pratiques sur votre situation', 'Support inclus', '1 mois de suivi email'],
    format: 'Visio ou présentiel',
    featured: true,
    badge: 'Le plus populaire',
    icon: 'User',
  },
  {
    id: 'parcours',
    titre: 'Parcours complet',
    description: 'Un parcours structuré pour maîtriser une thématique en profondeur et obtenir une attestation.',
    points: ['3 à 5 sessions individuelles', 'Suivi personnalisé', 'Attestation de formation', 'CPF en cours de certification'],
    format: 'Visio ou présentiel',
    featured: false,
    icon: 'GraduationCap',
  },
]
```

### data/tarifs-particulier.js
```js
export const TARIFS_PARTICULIER = [
  {
    id: 'decouverte',
    nom: 'Découverte',
    soustitre: 'Accès en ligne',
    prix: '49€',
    precision: 'Accès 30 jours',
    items: ['1 module en ligne', 'Supports téléchargeables', 'Exercices pratiques', 'Forum communauté'],
    featured: false,
    cta: 'Commencer',
  },
  {
    id: 'solo',
    nom: 'Solo',
    soustitre: 'Session individuelle',
    prix: 'À partir de 199€',
    precision: 'Session de 3h',
    items: ['1 session avec formateur', 'Cas pratiques sur votre situation', 'Support inclus', '1 mois de suivi email'],
    featured: true,
    badge: 'Le plus choisi',
    cta: 'Réserver',
  },
  {
    id: 'parcours',
    nom: 'Parcours',
    soustitre: 'Formation complète',
    prix: 'À partir de 499€',
    precision: 'Parcours complet',
    items: ['3 à 5 sessions individuelles', 'Suivi personnalisé', 'Attestation de formation', 'CPF en cours', 'Paiement en 3× disponible'],
    featured: false,
    cta: 'Nous contacter',
  },
]
```

---

## App.jsx

```jsx
export default function App() {
  return (
    <div className="bg-brand-bg text-brand-text min-h-screen">
      <Navbar />
      <main>
        <section id="accueil"><Hero /></section>
        <section id="entreprise"><OffresEntreprise /></section>
        <section id="tarifs-entreprise"><TarifsEntreprise /></section>
        <section id="particulier"><OffresParticulier /></section>
        <section id="tarifs-particulier"><TarifsParticulier /></section>
        <section id="pourquoi"><Pourquoi /></section>
        <section id="apropos"><APropos /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  )
}
```

---

## Formulaire contact dynamique

```jsx
const [audience, setAudience] = useState('entreprise')

const onSubmit = (data) => {
  const email = data.audience === 'entreprise'
    ? 'entreprise@skalable.fr'
    : 'formation@skalable.fr'
  const subject = encodeURIComponent(`Demande — ${data.organisation}`)
  const body = encodeURIComponent(
    `Profil: ${data.audience}\nNom: ${data.nom}\nOrganisation: ${data.organisation}\nEmail: ${data.email}\nThématique: ${data.thematique}\n\n${data.message}`
  )
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
}
```

---

## SEO

```html
<title>Skalable — Formation Tech pour Entreprises et Particuliers | France</title>
<meta name="description" content="Formations pratiques en automatisation, développement, cybersécurité et data. Pour les PME et les particuliers qui veulent prendre de l'avance. On forme. Vous scalez." />
```
