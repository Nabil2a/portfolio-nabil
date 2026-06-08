# Portfolio React TypeScript

Portfolio de Nabil Afenich, developpeur web full stack junior, construit avec React, TypeScript et Vite.

## Fonctionnalites React

- Navigation multi-pages avec routes React : `/`, `/stack`, `/projets`, `/experience`, `/accessibilite`, `/contact`.
- Mode clair / sombre avec sauvegarde dans `localStorage`.
- Filtrage interactif des projets par categorie.
- Panneau de detail qui change selon le projet selectionne.
- Copie de l'email dans le presse-papiers.
- Formulaire avec preparation automatique d'un email `mailto`.
- Design inclusif : skip link, focus visible, contraste, responsive et support `prefers-reduced-motion`.
- Projets reels avec liens vers Quiz des grands sorciers et Watch Your Mood.
- CV disponible depuis la page d'accueil.
- Competences detaillees : frontend, backend, MySQL, outils et pratiques.
- References professionnelles avec liens de contact.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvre l'URL affichee par Vite, generalement `http://127.0.0.1:5173/`.

## Build

```bash
npm run build
```

## Deploiement Vercel

1. Mets le contenu de ce dossier dans un repository GitHub.
2. Sur Vercel, importe le repository.
3. Vercel detecte Vite automatiquement.
4. Build command : `npm run build`
5. Output directory : `dist`

## Personnalisation

- Les projets, services et technologies sont dans `src/data.ts`.
- Le nom, l'email et les liens sociaux sont dans `src/profile.ts`.
- `src/App.tsx` gere uniquement la navigation, le theme et le rendu de la page active.
- Les composants communs sont dans `src/components`.
- Chaque page est isolee dans `src/pages`.
- Le style est dans `src/styles.css`.
- L'image hero est dans `src/assets/hero-workspace.png`.
- Le CV est dans `public/CV_Nabil_Afenich_dev.pdf`.

Tu peux aussi creer un fichier `.env` local a partir de `.env.example` :

```bash
VITE_CONTACT_EMAIL=ton-email@example.com
VITE_GITHUB_URL=https://github.com/ton-compte
VITE_LINKEDIN_URL=https://www.linkedin.com/in/ton-profil
```

Sur Vercel, ajoute ces variables dans `Project Settings > Environment Variables`.

## Structure

```text
src/
  App.tsx
  data.ts
  profile.ts
  routing.ts
  styles.css
  assets/
  components/
  pages/
```

Le fichier `vercel.json` redirige les routes vers `index.html`, ce qui permet d'ouvrir directement `/projets` ou `/contact` apres deploiement.
