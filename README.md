# CryptoTrack

## Description


CryptoTrack permet de consulter, rechercher et organiser 30 cryptomonnaies
provenant d'une **API personnalisée** 


## API utilisée

- **Nom** : API FastAPI personnalisée (CryptoTrack API)
- **URL locale** : http://localhost:8000
- **Documentation** : http://localhost:8000/docs
- **Source des données** : MOCK_DATA.csv (30 cryptomonnaies)



## Installation et lancement

Prérequis : Python 3.10+ et Node.js 20.19+ (requis par Vite 8).

### 1. API (FastAPI) — terminal 1
```bash
python -m venv .venv
# Windows : .venv\Scripts\activate    macOS/Linux : source .venv/bin/activate
pip install -r requirements.txt
python main.py
```
L'API tourne sur http://localhost:8000 (doc interactive : http://localhost:8000/docs).

Routes :
- `GET /items?search=btc` : liste des cryptos, filtrée par nom ou symbole (50 caractères max)
- `GET /items/{id}` : une crypto (ex. `/items/bitcoin`), 404 si introuvable

### 2. Frontend (React + Vite) — terminal 2
```bash
cp .env.example .env   # VITE_API_BASE=http://localhost:8000
npm install
npm run dev
```
Ouvre http://localhost:5173. Le front n'est accepté par l'API (CORS) que depuis
`http://localhost:5173` et le site Vercel ; pour une autre URL, ajoute-la à
`ALLOWED_ORIGINS` dans `main.py`.

### Autres commandes
```bash
npm run lint     # ESLint
npm run build    # build de production dans dist/
```

# commits
- [x] - preparation de l'environnement
- [x] - mettre les fichier python et la base de données pour les information crypto
- [x] - mettre le requirements.txt 
- [x] - Creation des dossiers et des fichers
 
- [x] - Creation du Footer et du Header ( NavBar)
-        - Connecter le header avec le FavoritesContext  
- [x] - Creation de FavoritesContext
- [x] - Creation de Home
- [x] - Creation de CryptoCard
- [x] - Creation de CryptoList 
- [x] - Creation de Favorites
- [x] - creation du fichier CryptoDetail
- [x] - creation du fichier APP et le modifier 
-        - creation du CryptoDetail 
- [x] - modification des fichiers 


# Fichier CSS
- [x] - Creation de css pour App.jsx
- [x] - Creattion de css pour header.jsx
- [x] - Creation de css pour Footer.jsx
- [x] - Creation de css pour CryptoCard
- [x] - Creation de css pour CryptoList
- [x] - Creation de css pour Home 
-        - modification de css pour home 
- [x] - Creation de css pour index 
- [x] - Creation de css pour CryptoDetail
- [x] - Creation de css pour Favorites 
-        - modification de css pour home 
-        - modification de jsx pour home 
- [x] - Mettre logo  

Madhav – Cégep Marie-Victorin, session Hiver 2025
