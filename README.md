# DEMTIS Dental Clinic - Next.js + Admin Dashboard

Version JavaScript/Next.js prête pour Vercel, avec panneau d'administration graphique.

## Stack
- Next.js App Router
- React
- Prisma ORM
- PostgreSQL (Neon, Supabase Postgres ou autre provider compatible)
- Auth admin par email / mot de passe

## Fonctionnalités
- Site vitrine premium pour clinique dentaire
- Pages: Accueil, À propos, Services, Équipe, Galerie, Blog, Contact
- Détail de chaque service
- Formulaire de contact
- Formulaire de rendez-vous
- SEO de base, sitemap, robots, Open Graph, JSON-LD
- Back-office admin pour gérer:
  - paramètres globaux
  - services
  - équipe
  - FAQ
  - galerie
  - témoignages
  - articles de blog
  - rendez-vous
  - messages

## Installation locale
1. Copier `.env.example` vers `.env.local`
2. Remplir:
   - DATABASE_URL
   - DIRECT_URL
   - SESSION_SECRET
   - NEXT_PUBLIC_SITE_URL
   - ADMIN_EMAIL
   - ADMIN_PASSWORD
3. Installer les dépendances:

```bash
npm install
```

4. Générer la base et les tables:

```bash
npx prisma db push
```

5. Injecter les données de démonstration:

```bash
npm run db:seed
```

6. Lancer le projet:

```bash
npm run dev
```

7. Ouvrir:
- Site: `http://localhost:3000`
- Admin: `http://localhost:3000/admin/login`

## Déploiement sur Vercel
1. Pousser le projet sur GitHub
2. Importer le repo dans Vercel
3. Ajouter une base PostgreSQL (Neon / Supabase / autre)
4. Définir les variables d'environnement dans Vercel:
   - DATABASE_URL
   - DIRECT_URL
   - SESSION_SECRET
   - NEXT_PUBLIC_SITE_URL
   - ADMIN_EMAIL
   - ADMIN_PASSWORD
5. Déployer
6. Exécuter ensuite les commandes Prisma depuis votre machine locale pointée vers la base de prod:

```bash
npx prisma db push
npm run db:seed
```

## Compte admin
Le seed crée automatiquement un compte administrateur à partir de:
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Changez-les avant la mise en production.

## Notes importantes
- Sans base de données, le site public peut afficher les contenus de démonstration, mais l'admin ne pourra pas enregistrer de modifications.
- Remplacez les images SVG de démonstration par vos vrais visuels.
- Pour les uploads réels d'images, vous pouvez brancher Vercel Blob, Supabase Storage ou Cloudinary plus tard.
