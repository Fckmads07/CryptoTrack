"""API CryptoTrack : 30 cryptomonnaies, avec les vrais prix de CoinGecko.

Le fichier MOCK_DATA.csv donne la liste, les catégories et les descriptions. Il garde
aussi des prix de démonstration, utilisés seulement si CoinGecko ne répond pas ; dans
ce cas `live` vaut false et la page le dit.
"""
import csv
import json
import time
import urllib.parse
import urllib.request
from pathlib import Path as FilePath

from fastapi import APIRouter, FastAPI, HTTPException, Path, Query, Response

NUMBERS = ["price_usd", "market_cap_usd", "volume_24h_usd", "change_24h", "change_7d", "ath_usd", "circulating_supply"]
CACHE_SECONDS = 60
RETRY_SECONDS = 20
HISTORY_POINTS = 56  # sept jours, un point toutes les trois heures

router = APIRouter()
cache = {"prices": {}, "until": 0.0}


def read_csv():
    with open(FilePath(__file__).with_name("MOCK_DATA.csv"), encoding="utf-8") as file:
        items = list(csv.DictReader(file))
    for item in items:
        for key in NUMBERS:
            item[key] = float(item[key])
        item["rank"] = int(item["rank"])
        item["max_supply"] = float(item["max_supply"]) if item["max_supply"] else None
    return items


COINS = read_csv()


def fetch_prices():
    query = urllib.parse.urlencode({
        "vs_currency": "usd",
        "ids": ",".join(coin["id"] for coin in COINS),
        "sparkline": "true",
        "price_change_percentage": "24h,7d",
    })
    request = urllib.request.Request(
        f"https://api.coingecko.com/api/v3/coins/markets?{query}",
        headers={"Accept": "application/json", "User-Agent": "CryptoTrack"},
    )
    with urllib.request.urlopen(request, timeout=6) as response:
        return {row["id"]: row for row in json.load(response)}


def prices():
    """Les derniers prix reçus. En cas de panne, on garde les anciens et on réessaie un peu plus tard."""
    now = time.monotonic()
    if now >= cache["until"]:
        cache["until"] = now + RETRY_SECONDS  # les autres visiteurs n'attendent pas la même panne
        try:
            cache["prices"] = fetch_prices()
            cache["until"] = now + CACHE_SECONDS
        except (OSError, ValueError, KeyError, TypeError):
            pass
    return cache["prices"]


def merge(coin, row):
    if not row or not row.get("current_price"):
        return {**coin, "live": False, "updated_at": None, "history": []}
    history = (row.get("sparkline_in_7d") or {}).get("price") or []
    step = max(1, len(history) // HISTORY_POINTS)
    return {
        **coin,
        "live": True,
        "updated_at": row.get("last_updated"),
        "price_usd": row["current_price"],
        "market_cap_usd": row.get("market_cap") or 0,
        "volume_24h_usd": row.get("total_volume") or 0,
        "change_24h": row.get("price_change_percentage_24h_in_currency") or 0,
        "change_7d": row.get("price_change_percentage_7d_in_currency") or 0,
        "ath_usd": row.get("ath") or coin["ath_usd"],
        "circulating_supply": row.get("circulating_supply") or 0,
        "max_supply": row.get("max_supply"),
        "rank": row.get("market_cap_rank") or coin["rank"],
        "history": history[::-step][::-1],  # on garde toujours le dernier prix
    }


# `def` et pas `async def` : FastAPI fait alors l'appel à CoinGecko hors de sa boucle principale.
@router.get("/items")
def read_items(response: Response, search: str = Query("", max_length=50)):
    """Toutes les cryptos, avec une recherche optionnelle par nom ou symbole."""
    response.headers["Cache-Control"] = "public, max-age=0, s-maxage=60, stale-while-revalidate=300"
    latest, wanted = prices(), search.strip().lower()
    return [merge(coin, latest.get(coin["id"])) for coin in COINS
            if wanted in coin["name"].lower() or wanted in coin["symbol"].lower()]


@router.get("/items/{item_id}")
def read_item(item_id: str = Path(max_length=50)):
    """Une seule crypto (ex : /api/items/bitcoin)."""
    coin = next((c for c in COINS if c["id"] == item_id), None)
    if not coin:
        raise HTTPException(status_code=404, detail="Crypto introuvable")
    return merge(coin, prices().get(item_id))


app = FastAPI(title="CryptoTrack", docs_url="/api/docs", openapi_url="/api/openapi.json")
app.include_router(router, prefix="/api")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)
