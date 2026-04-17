import os
from app.config import SYMBOLS_FILE


class SymbolService:
    def __init__(self):
        self.symbols = self.load_symbols()

    def load_symbols(self):
        try:
            if not os.path.exists(SYMBOLS_FILE):
                print(f"Symbols file not found: {SYMBOLS_FILE}")
                return []

            with open(SYMBOLS_FILE, "r", encoding="utf-8") as file:
                symbols = [
                    line.strip().upper()
                    for line in file
                    if line.strip()
                ]

            print(f"Loaded {len(symbols)} symbols")
            return symbols

        except Exception as error:
            print("Error loading symbols:", error)
            return []

    def get_suggestions(self, query, limit=10):
        if not query:
            return []

        query = query.upper()

        matches = [
            symbol for symbol in self.symbols
            if symbol.startswith(query)
        ]

        return matches[:limit]