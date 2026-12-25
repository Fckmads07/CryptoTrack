"""Lancer : python -m unittest   (aucun accès à Internet)"""
import unittest

import main

ROW = {"id": "bitcoin", "current_price": 50000, "market_cap": 1e12, "market_cap_rank": 1, "total_volume": 2e10,
       "price_change_percentage_24h_in_currency": 4.2, "price_change_percentage_7d_in_currency": None,
       "ath": 126080, "circulating_supply": 2e7, "max_supply": 2.1e7, "last_updated": "2026-01-01T00:00:00Z",
       "sparkline_in_7d": {"price": list(range(168))}}


class Prices(unittest.TestCase):
    def setUp(self):
        main.cache.update(prices={}, until=0.0)
        self.calls = 0

    def answer(self, result):
        def fetch():
            self.calls += 1
            if isinstance(result, Exception):
                raise result
            return result
        original, main.fetch_prices = main.fetch_prices, fetch
        self.addCleanup(setattr, main, "fetch_prices", original)

    def test_live_price_replaces_the_demo_one(self):
        self.answer({"bitcoin": ROW})
        item = main.read_item("bitcoin")
        self.assertTrue(item["live"])
        self.assertEqual((item["price_usd"], item["change_7d"]), (50000, 0))
        self.assertEqual((len(item["history"]), item["history"][-1]), (56, 167))
        self.assertFalse(main.read_item("ethereum")["live"])

    def test_one_call_for_many_visitors(self):
        self.answer({"bitcoin": ROW})
        for _ in range(5):
            main.prices()
        self.assertEqual(self.calls, 1)

    def test_outage_keeps_the_last_prices(self):
        self.answer({"bitcoin": ROW})
        main.prices()
        main.cache["until"] = 0.0
        self.answer(OSError("down"))
        self.assertTrue(main.read_item("bitcoin")["live"])
        self.assertEqual(self.calls, 2)

    def test_outage_from_the_start_says_demo(self):
        self.answer(ValueError("not json"))
        item = main.read_item("bitcoin")
        self.assertFalse(item["live"])
        self.assertGreater(item["price_usd"], 0)

    def test_unknown_coin(self):
        with self.assertRaises(main.HTTPException):
            main.read_item("nothing")


if __name__ == "__main__":
    unittest.main()
