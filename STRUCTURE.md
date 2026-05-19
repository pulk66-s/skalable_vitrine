# Skalable — Structure du site (v3)

## Format général

SPA single-page avec navigation par ancres. La nouveauté majeure : une section de sélection d'audience après le Hero pour orienter chaque visiteur vers son parcours (Entreprise ou Particulier).

---

## 1. Navigation

**Contenu :**
- Logo Skalable à gauche
- Liens : Offres · Tarifs · À propos · Contact
- 2 boutons CTA à droite :
  - "Je suis une entreprise" (outline) → scroll vers #entreprise
  - "Je suis un particulier" (plein) → scroll vers #particulier
- Sur mobile : menu hamburger avec les deux CTA en bas

---

## 2. Section Hero

**Badge :** "Automatisation · Dev · Cybersécurité · Data"

**Titre H1 :**
On forme.
Vous scalez.

**Sous-titre :**
Des formations tech concrètes pour les entreprises qui veulent transformer leurs équipes et les particuliers qui veulent faire évoluer leur carrière.

**2 chemins visuels (cards cliquables) :**

### Chemin Entreprise
- Icône : building/office
- Titre : "Vous êtes une entreprise"
- Description : "Formez vos équipes, automatisez vos processus, transformez votre PME."
- Badge : "Financement OPCO possible"
- CTA : "Voir les offres entreprise" → #entreprise

### Chemin Particulier
- Icône : user/person
- Titre : "Vous êtes un particulier"
- Description : "Montez en compétences, boostez votre carrière, maîtrisez les outils tech."
- Badge : "Certification CPF en cours"
- CTA : "Voir les offres particulier" → #particulier

**Stats :**
- "50+" — Entreprises accompagnées
- "200+" — Particuliers formés
- "4" — Domaines d'expertise
- "100%" — Applicable dès le lendemain

---

## 3. Section Offres Entreprise

**ID :** `#entreprise`

**Surtitle :** "OFFRES ENTREPRISE"

**Titre :** "Formez et transformez votre équipe"

**Sous-titre :** "Des ateliers animés en présentiel ou distanciel, conçus pour votre secteur et applicables dès le lendemain. Tarifs par groupe."

**4 cards de formation (grid 2×2) :**

### Card 1 — Automatisation & No-Code (featured)
- Badge : "Le plus demandé"
- Titre : "Automatisation & No-Code"
- Description : "Connectez vos outils, éliminez les tâches manuelles et créez vos premiers workflows automatisés sans coder."
- Points : Make / Zapier / N8N · Connexion CRM email agenda · Workflows sur mesure · 5 automatisations clés PME
- Durée : Journée complète
- CTA : "En savoir plus"

### Card 2 — Développement & Intégrations
- Titre : "Développement & Intégrations"
- Description : "Des outils internes sur mesure : applications métier, connecteurs API, tableaux de bord et automatisations avancées."
- Points : Applications web sur mesure · Intégrations entre vos outils · APIs et connecteurs métier · Formation au résultat
- Durée : Sur devis
- CTA : "En savoir plus"

### Card 3 — Cybersécurité
- Titre : "Cybersécurité Essentielle"
- Description : "Protégez votre entreprise et sensibilisez vos équipes aux bonnes pratiques cyber et RGPD."
- Points : Phishing / mots de passe / 2FA · RGPD simplifié · Audit de sécurité · Plan de réponse
- Durée : Demi-journée
- CTA : "En savoir plus"

### Card 4 — Data & Reporting
- Titre : "Data & Reporting"
- Description : "Transformez vos données en tableaux de bord actionnables pour piloter votre activité en temps réel."
- Points : Tableaux de bord sur mesure · Reporting automatisé · Connexion sources de données · Formation indicateurs
- Durée : Journée complète
- CTA : "En savoir plus"

---

## 4. Section Tarifs Entreprise

**ID :** `#tarifs-entreprise`

**Surtitle :** "TARIFS ENTREPRISE"

**Titre :** "Par groupe, pas par personne"

**Sous-titre :** "Pour une équipe de 10, comptez moins de 90€ par collaborateur."

**3 plans :**

### Starter Entreprise
- Prix : "À partir de 490€"
- Précision : "Groupe jusqu'à 10 personnes"
- Durée : Demi-journée (3h)
- Inclus : 1 thématique au choix · Support inclus · Ressources en ligne · 1 mois de suivi email
- CTA : "Réserver"

### Essentiel Entreprise (featured)
- Badge : "Recommandé"
- Prix : "À partir de 890€"
- Précision : "Groupe jusqu'à 10 personnes"
- Durée : Journée complète (7h)
- Inclus : 1 thématique au choix · Cas pratiques sur vos outils · Support + exercices · 3 mois de suivi · 1 session Q&R (1h)
- CTA : "Réserver"

### Parcours Entreprise
- Prix : "Sur devis"
- Précision : "Adapté à vos besoins"
- Durée : 3 à 5 jours
- Inclus : Multi-thématiques · Audit préalable · Contenu personnalisé · Suivi mensuel 3 mois · Éligible OPCO
- CTA : "Nous contacter"

**Note OPCO :**
"Nos formations peuvent être financées par votre OPCO. Notre équipe vous accompagne dans les démarches."

---

## 5. Section Offres Particulier

**ID :** `#particulier`

**Surtitle :** "OFFRES PARTICULIER"

**Titre :** "Investissez dans vos compétences"

**Sous-titre :** "Des formations individuelles flexibles pour maîtriser les outils tech les plus recherchés du marché."

**3 cards de formation :**

### Card 1 — Accès Formation en ligne
- Badge : "Flexible"
- Titre : "Formation en ligne"
- Description : "Accédez à nos modules de formation à votre rythme, depuis chez vous, sur la thématique de votre choix."
- Points : Vidéos + supports téléchargeables · Exercices pratiques · Accès illimité 6 mois · Communauté d'apprenants
- Thématiques : Automatisation · Cybersécurité · Data · Dev no-code
- CTA : "Voir les modules"

### Card 2 — Session individuelle (featured)
- Badge : "Le plus populaire"
- Titre : "Session individuelle"
- Description : "Une session en face-à-face avec un formateur expert, entièrement dédiée à votre cas et vos objectifs."
- Points : 3h de formation personnalisée · Cas pratiques sur votre situation · Support de formation inclus · 1 mois de suivi email
- Format : Visio ou présentiel
- CTA : "Réserver ma session"

### Card 3 — Parcours certifiant
- Titre : "Parcours complet"
- Description : "Un parcours structuré sur plusieurs semaines pour maîtriser une thématique en profondeur et obtenir une attestation."
- Points : 3 à 5 sessions individuelles · Suivi personnalisé · Attestation de formation · CPF en cours de certification
- Format : Visio ou présentiel
- CTA : "En savoir plus"

---

## 6. Section Tarifs Particulier

**ID :** `#tarifs-particulier`

**Surtitle :** "TARIFS PARTICULIER"

**Titre :** "Accessible à tous"

**Sous-titre :** "Des tarifs pensés pour les budgets individuels. Paiement en plusieurs fois disponible."

**3 plans :**

### Découverte
- Prix : "49€"
- Précision : "Accès 30 jours"
- Contenu : 1 module en ligne · Supports téléchargeables · Exercices pratiques · Forum communauté
- CTA : "Commencer"

### Solo (featured)
- Badge : "Le plus choisi"
- Prix : "À partir de 199€"
- Précision : "Session de 3h"
- Contenu : 1 session individuelle avec formateur · Cas pratiques sur votre situation · Support inclus · 1 mois de suivi email
- CTA : "Réserver"

### Parcours
- Prix : "À partir de 499€"
- Précision : "Parcours complet"
- Contenu : 3 à 5 sessions individuelles · Suivi personnalisé · Attestation de formation · CPF en cours de certification · Paiement en 3× disponible
- CTA : "Nous contacter"

**Note CPF :**
"La certification Qualiopi est en cours d'obtention. Nos formations seront bientôt éligibles au CPF."

---

## 7. Section Pourquoi Skalable

**Titre :** "La différence Skalable"

**4 arguments (communs aux deux cibles) :**
- "100% pratique" — Pas de théorie inutile. Outils opérationnels à la fin de chaque session.
- "Adapté à votre contexte" — Chaque formation est personnalisée selon votre situation réelle.
- "ROI immédiat" — Gains de temps mesurables dès la première utilisation.
- "Une équipe dédiée" — Experts pluridisciplinaires sur chaque projet.

---

## 8. Section À propos

**Titre :** "Qui sommes-nous ?"

**Texte :**
"Skalable est une équipe d'experts tech pluridisciplinaires convaincus que la transformation digitale ne devrait pas être réservée aux grandes entreprises — ni aux personnes qui ont déjà un bagage technique.

Nous accompagnons aussi bien les PME qui veulent transformer leurs équipes que les particuliers qui veulent faire évoluer leur carrière. Même exigence, même approche pratique, formats adaptés.

Pas de jargon inutile. Pas de théorie déconnectée. Juste des compétences concrètes, applicables dès le lendemain."

**Points de crédibilité :**
- Équipe pluridisciplinaire (dev, data, cyber, pédagogie)
- Interventions en France entière
- Présentiel ou distanciel
- Entreprise française, données hébergées en Europe

---

## 9. Section Contact

**Titre :** "Parlons de votre projet"

**Sous-titre :** "Premier échange gratuit de 30 minutes, sans engagement."

**Champ "Vous êtes" (radio ou select) :**
- Une entreprise
- Un particulier

**Formulaire commun :**
- Nom complet *
- Entreprise (si entreprise) / Poste actuel (si particulier)
- Email *
- Téléphone (optionnel)
- Thématique : Automatisation · Développement · Cybersécurité · Data · Parcours sur mesure
- Message (optionnel)

**CTA :** "Envoyer notre demande"

**Infos :**
- contact@skalable.fr
- France entière — présentiel ou distanciel

---

## 10. Footer

- Logo + slogan
- 2 colonnes de liens : Entreprises (Offres · Tarifs) / Particuliers (Offres · Tarifs)
- Liens généraux : À propos · Contact · Mentions légales
- © 2024 Skalable. Tous droits réservés.
