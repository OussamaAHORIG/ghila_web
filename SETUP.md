# Ghila Frontend Web - Lié au Backend

Ce projet Next.js est maintenant lié à `ghila_backend`.

## Configuration

### Backend

1. Naviguez vers le backend :
```bash
cd Ghila_sec/ghila_backend
```

2. Installez les dépendances :
```bash
npm install
```

3. Démarrez le serveur :
```bash
npm run dev
```

Le backend tournera sur `http://localhost:5000`

### Frontend

1. Naviguez vers le frontend :
```bash
cd Ghila_sec/ghila_frontend_web
```

2. Installez les dépendances :
```bash
npm install
```

3. Démarrez le serveur de développement :
```bash
npm run dev
```

Le frontend tournera sur `http://localhost:3000`

## Routes API Utilisées

- `GET /api/products` - Récupère la liste des produits
- `GET /api/products/:id` - Récupère un produit spécifique
- `GET /api/shops` - Récupère la liste des magasins
- `GET /api/orders` - Récupère les commandes
- `POST /api/auth/login` - Connexion utilisateur
- `POST /api/auth/register` - Inscription utilisateur

Les images sont servies depuis `http://localhost:5000/assets`

## Variables d'Environnement

Le fichier `.env.local` contient :
- `NEXT_PUBLIC_API_URL=http://localhost:5000/api` - URL de l'API backend
- `NEXT_PUBLIC_ASSETS_URL=http://localhost:5000/assets` - URL des images
