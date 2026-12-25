# CryptoTrack

30 cryptomonnaies, leurs prix et leurs mouvements, dans une ville en 3D : chaque tour est une crypto. En ligne : <https://crypto-track-ljis.vercel.app>

- **Accueil** : la ville. La hauteur d'une tour est la valeur totale de la crypto, sa couleur dit si elle a monté ou baissé en 24 heures. Elle tourne à la souris ou au doigt.
- **Marché** : recherche, catégories et tri.
- **Fiche** : prix, graphique des sept derniers jours et chiffres clés.
- **Favoris** : gardés dans ton navigateur.

## Comment ça marche

Le front-end (React et Vite) appelle un back-end FastAPI, servi par le même site sous `/api`. Le back-end demande les prix à [CoinGecko](https://www.coingecko.com) une fois par minute au plus, quel que soit le nombre de visiteurs.

Si CoinGecko ne répond pas, l'API garde les derniers prix reçus. Si elle n'en a encore reçu aucun, elle donne les prix d'exemple de `MOCK_DATA.csv`, et la page le dit clairement.

| Route | Réponse |
| --- | --- |
| `GET /api/items?search=btc` | les cryptos, filtrées par nom ou symbole |
| `GET /api/items/{id}` | une crypto, par exemple `/api/items/bitcoin` |
| `GET /api/docs` | la documentation interactive |

## Lancer le projet

Il faut Python 3.10 ou plus récent et Node.js 20.19 ou plus récent. Dans un premier terminal, l'API :

```bash
python -m venv .venv
# Windows : .venv\Scripts\activate    macOS, Linux : source .venv/bin/activate
pip install -r requirements.txt
python main.py
```

Dans un deuxième, la page, sur <http://localhost:5173> :

```bash
npm install
npm run dev
```

## Vérifier

```bash
python -m unittest   # l'API, sans Internet
npm test             # les calculs de la page
npm run lint
npm run build
```

Commencé comme projet de session au Cégep, continué ensuite.
