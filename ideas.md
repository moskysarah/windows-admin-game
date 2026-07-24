# Windows Admin Quest - Design & Concept

## Game Vision

**Windows Admin Quest** est un jeu éducatif interactif qui transforme l'apprentissage de l'administration Windows en une aventure immersive. Le joueur progresse à travers trois niveaux de compétence (Support Technique → Admin Junior → Admin Senior) en résolvant des défis pratiques, des simulations de système et des quiz interactifs.

---

## Design Philosophy

### Chosen Aesthetic: **Cyberpunk Terminal Meets Professional Dashboard**

**Theme Name:** *TechFlow Command Center*

**Intro:** Une fusion entre l'esthétique hacker/cyberpunk (grille, néons, code) et l'interface professionnelle moderne (clarté, hiérarchie, efficacité). Le joueur se sent comme un administrateur système dans un centre de commande futuriste.

**Design Movement:** Cyberpunk minimaliste + Material Design 3 + Glassmorphism

**Core Principles:**
1. **Terminal Authenticity** - Interface ressemble à un vrai terminal Windows/PowerShell avec grille, monospace font, et commandes
2. **Progressive Complexity** - Visuels simples au début, deviennent plus complexes avec des effets néon/glow
3. **Feedback Immédiat** - Chaque action produit une réponse visuelle (scan, bip, animation)
4. **Gamification Visible** - Progression bar, badges, niveaux affichés en temps réel

**Color Philosophy:**
- **Primary Neon:** `#00D9FF` (cyan électrique) - Actions principales, succès
- **Secondary Neon:** `#FF006E` (magenta) - Avertissements, erreurs
- **Background:** `#0A0E27` (bleu très foncé/noir) - Terminal sombre
- **Accent Gold:** `#FFD60A` (or) - Récompenses, achievements
- **Neutral Grid:** `#1E293B` (gris bleu) - Grille, bordures

**Layout Paradigm:**
- Écran principal : grille hexagonale/carrée avec 6-9 zones d'interaction
- Menu latéral : liste de niveaux/missions avec progression
- Centre : zone d'action principale (quiz, simulation, défi)
- Bas : barre d'état avec santé, score, temps

**Signature Elements:**
1. **Scanning Effect** - Lignes qui balayent l'écran lors du chargement
2. **Glitch Animation** - Petits glitches visuels sur les erreurs
3. **Holographic Cards** - Cartes avec effet verre/hologramme pour les défis

**Interaction Philosophy:**
- Clics = commandes système
- Hover = highlight cyan avec glow
- Succès = explosion de particules dorées
- Erreur = flash rouge + son d'alerte

**Animation:**
- Entrée: Fade + scale 0.95 → 1 (200ms ease-out)
- Hover: Glow cyan + scale 1.02 (150ms)
- Succès: Particules dorées + confetti (400ms)
- Erreur: Flash rouge + shake (300ms)
- Transition niveau: Scan horizontal + fade (500ms)

**Typography System:**
- **Display:** Courier New / IBM Plex Mono (bold) - Titres, noms de niveaux
- **Body:** Roboto Mono (regular) - Texte principal, descriptions
- **UI:** Inter (medium) - Boutons, labels

**Brand Essence:**
*"L'école d'administration Windows où chaque défi te rapproche du statut d'expert système."*

**Personality:** Futuriste, Ludique, Professionnel

**Brand Voice:**
- Headlines: "SYSTÈME COMPROMIS - Répare-le !" / "ACCÈS ADMINISTRATEUR OBTENU ✓"
- CTAs: "EXÉCUTER LA COMMANDE" / "SCANNER LE RÉSEAU" / "VALIDER LA SOLUTION"
- Microcopy: "Erreur détectée... Réessaie" / "Authentification réussie"

**Wordmark & Logo:**
- Logo: Symbole de terminal/fenêtre Windows stylisé avec une couronne (admin)
- Couleur: Cyan avec effet glow
- Pas de texte, juste le symbole

**Signature Brand Color:** `#00D9FF` (Cyan Neon)

---

## Game Structure

### Three Progression Levels

#### Level 1: Support Technique (Beginner)
- **Missions:** 5-6 défis
- **Topics:** Gestion des utilisateurs, Fichiers & Permissions, Dépannage basique
- **Mechanics:** Quiz + Simulations simples
- **Reward:** Badge "Support Tier"

#### Level 2: Admin Junior (Intermediate)
- **Missions:** 6-7 défis
- **Topics:** PowerShell, Gestion des services, Registre Windows, Réseau
- **Mechanics:** Quiz + Simulations + Mini-jeux
- **Reward:** Badge "Junior Admin"

#### Level 3: Admin Senior (Advanced)
- **Missions:** 7-8 défis
- **Topics:** Active Directory, Sécurité avancée, Automatisation, Troubleshooting
- **Mechanics:** Quiz + Simulations complexes + Défis en temps réel
- **Reward:** Badge "Senior Admin" + Certificat

### Game Mechanics

1. **Quiz Interactif** - Questions à choix multiples avec explications détaillées
2. **Simulations** - Scénarios pratiques (ex: créer un utilisateur, configurer un service)
3. **Mini-jeux** - Défis rapides (ex: identifier l'erreur, optimiser la performance)
4. **Progression** - Barre XP, badges, niveaux débloqués
5. **Leaderboard** - Score global, temps de complétion

---

## Visual Assets Needed

1. **Hero Background** - Grille cyberpunk avec particules
2. **Terminal Window** - Fenêtre de commande stylisée
3. **Badge Icons** - Support, Junior, Senior (avec effet glow)
4. **Particle Effects** - Succès, erreur, scan
5. **UI Elements** - Boutons, cartes, progressbars (avec effet néon)

---

## Technical Stack

- **Frontend:** React 19 + Vite + Tailwind CSS 4
- **Game Engine:** Babylon.js (3D/2D)
- **State Management:** React hooks
- **Styling:** Tailwind + custom CSS for neon effects
- **Audio:** Web Audio API (bips, sons de succès)

---

## Deliverables

1. ✅ Écran d'accueil avec sélection de niveau
2. ✅ Interface de jeu avec 3 niveaux
3. ✅ Système de quiz avec feedback
4. ✅ Simulations interactives
5. ✅ Système de progression et badges
6. ✅ Effets visuels cyberpunk
7. ✅ Responsive design (desktop + tablet)

---

## Success Criteria

- [ ] Jeu complètement jouable avec tous les niveaux
- [ ] Visuels cyberpunk cohérents et attrayants
- [ ] Contenu pédagogique précis et utile
- [ ] Performance fluide (60 FPS)
- [ ] Responsive sur tous les appareils
- [ ] Système de progression fonctionnel
