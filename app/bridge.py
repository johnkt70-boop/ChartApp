import json
from PySide6.QtCore import QObject, Slot

from backend.services.data_service import DataService
from backend.services.symbol_service import SymbolService


class Bridge(QObject):
    def __init__(self):
        super().__init__()
        self.data_service = DataService()
        self.symbol_service = SymbolService()

    @Slot(str, str, result=str)
    def load_chart_data(self, ticker, timeframe):
        try:
            print(f"Bridge request received: ticker={ticker}, timeframe={timeframe}")

            chart_data = self.data_service.get_chart_data(ticker, timeframe)

            print(f"Sending {len(chart_data)} bars to frontend")

            return json.dumps({
                "success": True,
                "data": chart_data
            })

        except Exception as error:
            print("Bridge error:", str(error))

            return json.dumps({
                "success": False,
                "error": str(error
            )})

    @Slot(str, result=str)
    def get_symbol_suggestions(self, query):
        try:
            suggestions = self.symbol_service.get_suggestions(query)

            return json.dumps({
                "success": True,
                "data": suggestions
            })

        except Exception as error:
            return json.dumps({
                "success": False,
                "error": str(error)
            })