# PROMPT — Mise à jour du site Skalable vers la v3

Tu vas modifier le site vitrine Skalable déjà développé pour intégrer une double audience : Entreprise et Particulier. Ne recrée rien from scratch — identifie les fichiers existants et applique uniquement les changements listés ci-dessous dans l'ordre.

---

## ÉTAPE 1 — Créer les nouveaux fichiers de données

Crée ces 4 fichiers dans `src/data/` :

### src/data/offres-entreprise.js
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

### src/data/tarifs-entreprise.js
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

### src/data/offres-particulier.js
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

### src/data/tarifs-particulier.js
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

## ÉTAPE 2 — Modifier la Navbar

Remplace les CTA actuels de la navbar par deux boutons distincts :
- Bouton outline : "Je suis une entreprise" → scroll vers `#entreprise`
- Bouton plein (bg-brand-blue) : "Je suis un particulier" → scroll vers `#particulier`

Sur mobile, ces deux boutons apparaissent en bas du menu hamburger, empilés verticalement.

---

## ÉTAPE 3 — Modifier la section Hero

### Modifier le badge pill
Remplace le texte existant par :
`Automatisation · Dev · Cybersécurité · Data`

### Modifier le sous-titre
Remplace par :
`Des formations tech concrètes pour les entreprises qui veulent transformer leurs équipes et les particuliers qui veulent faire évoluer leur carrière.`

### Ajouter les deux cards d'audience sous le sous-titre

Ajoute deux cards cliquables côte à côte (grid 2 colonnes) après les boutons CTA existants :

**Card Entreprise** (bordure brand-border, hover bordure brand-blue) :
- Icône Lucide : `Building2` (24px, couleur brand-blue)
- Titre : "Vous êtes une entreprise"
- Description : "Formez vos équipes, automatisez vos processus, transformez votre PME."
- Badge pill : "Financement OPCO possible"
- Flèche → à droite
- Click : scroll vers `#entreprise`

**Card Particulier** (bg-brand-blue, hover opacity légèrement réduite) :
- Icône Lucide : `User` (24px, couleur white)
- Titre : "Vous êtes un particulier"
- Description : "Montez en compétences, boostez votre carrière, maîtrisez les outils tech."
- Badge pill : "Certification CPF en cours"
- Flèche → à droite
- Click : scroll vers `#particulier`

### Mettre à jour les stats
Remplace les stats existantes par ces 4 valeurs (grid 4 colonnes sur desktop, 2×2 sur mobile) :
- `50+` — Entreprises accompagnées
- `200+` — Particuliers formés
- `4` — Domaines d'expertise
- `100%` — Applicable dès le lendemain

---

## ÉTAPE 4 — Remplacer la section Offres existante

Supprime la section Offres actuelle et crée deux nouvelles sections distinctes :

### Section OffresEntreprise (id="entreprise")
- Surtitle : "OFFRES ENTREPRISE" (couleur brand-blue, uppercase, tracking-widest)
- Titre : "Formez et transformez votre équipe"
- Sous-titre : "Des ateliers animés en présentiel ou distanciel, conçus pour votre secteur."
- Grid 2×2 des 4 offres depuis `OFFRES_ENTREPRISE`
- Note OPCO sous les cards : "Nos formations peuvent être financées par votre OPCO."

### Section OffresParticulier (id="particulier")
- Surtitle : "OFFRES PARTICULIER" (couleur brand-blue, uppercase, tracking-widest)
- Titre : "Investissez dans vos compétences"
- Sous-titre : "Des formations individuelles flexibles pour maîtriser les outils tech les plus recherchés."
- Grid 3 colonnes des 3 offres depuis `OFFRES_PARTICULIER`
- Note CPF sous les cards : "La certification Qualiopi est en cours d'obtention."

---

## ÉTAPE 5 — Remplacer la section Tarifs existante

Supprime la section Tarifs actuelle et crée deux nouvelles sections :

### Section TarifsEntreprise (id="tarifs-entreprise")
- Surtitle : "TARIFS ENTREPRISE"
- Titre : "Par groupe, pas par personne"
- Sous-titre : "Pour une équipe de 10, comptez moins de 90€ par collaborateur."
- 3 plans depuis `TARIFS_ENTREPRISE`
- Note OPCO en bas

### Section TarifsParticulier (id="tarifs-particulier")
- Surtitle : "TARIFS PARTICULIER"
- Titre : "Accessible à tous"
- Sous-titre : "Des tarifs pensés pour les budgets individuels. Paiement en plusieurs fois disponible."
- 3 plans depuis `TARIFS_PARTICULIER`
- Note CPF en bas

---

## ÉTAPE 6 — Mettre à jour le formulaire Contact

### Ajouter un toggle audience en haut du formulaire
Deux boutons radio stylisés (tabs) :
- "Une entreprise" | "Un particulier"
- Sélection par défaut : "Une entreprise"

### Adapter dynamiquement le champ organisation
- Si "entreprise" sélectionné → label : "Nom de votre entreprise"
- Si "particulier" sélectionné → label : "Votre poste actuel"

### Adapter le mailto au submit
- Si entreprise → envoie à `entreprise@skalable.fr`
- Si particulier → envoie à `formation@skalable.fr`

### Mettre à jour les options de thématique
`Automatisation · Développement · Cybersécurité · Data · Parcours sur mesure · Pas encore décidé`

---

## ÉTAPE 7 — Mettre à jour le Footer

Remplace la colonne de liens unique par 3 colonnes :
- **Entreprises** : Offres entreprise · Tarifs entreprise
- **Particuliers** : Offres particulier · Tarifs particulier
- **Général** : À propos · Contact · Mentions légales

---

## ÉTAPE 8 — Mettre à jour App.jsx

Remplace la liste des sections par :
```jsx
<section id="accueil"><Hero /></section>
<section id="entreprise"><OffresEntreprise /></section>
<section id="tarifs-entreprise"><TarifsEntreprise /></section>
<section id="particulier"><OffresParticulier /></section>
<section id="tarifs-particulier"><TarifsParticulier /></section>
<section id="pourquoi"><Pourquoi /></section>
<section id="apropos"><APropos /></section>
<section id="contact"><Contact /></section>
```

---

## ÉTAPE 9 — Mettre à jour le SEO

```html
<title>Skalable — Formation Tech pour Entreprises et Particuliers | France</title>
<meta name="description" content="Formations pratiques en automatisation, développement, cybersécurité et data. Pour les PME et les particuliers. On forme. Vous scalez." />
```

---

## CE QU'IL NE FAUT PAS TOUCHER

- Le design system (couleurs, typographie, espacements, bordures)
- Les animations Framer Motion existantes
- Les composants UI réutilisables (Button, Badge, SectionHeader, Logo)
- La section Pourquoi Skalable
- La section À propos
- La logique de scroll spy de la navbar

---

## VALIDATION FINALE

```bash
# Vérifier qu'aucune ancienne donnée d'offre n'est référencée
grep -r "offres.js\|OFFRES\b" src/

# Lancer le build
npm run build
```

Checklist :
- [ ] 2 cards d'audience dans le Hero
- [ ] 4 stats dans le Hero
- [ ] Section entreprise avec 4 offres en 2×2
- [ ] Section particulier avec 3 offres en grille
- [ ] 2 sections tarifs distinctes
- [ ] Formulaire contact avec toggle audience
- [ ] Footer avec 3 colonnes de liens
- [ ] npm run build sans erreur
- [ ] Responsive mobile vérifié (375px)
