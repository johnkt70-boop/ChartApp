from backend.connections.csv_loader import CSVLoader
from app.config import DEFAULT_BARS_TO_LOAD


class DataService:
    def __init__(self):
        self.csv_loader = CSVLoader()

    def get_chart_data(self, ticker, timeframe):
        df = self.csv_loader.load_csv_data(ticker, timeframe)

        df = df.tail(DEFAULT_BARS_TO_LOAD)

        chart_data = []

        intraday_timeframes = ["1m", "5m", "15m", "30m"]

        for _, row in df.iterrows():
            if timeframe in intraday_timeframes:
                time_value = int(row["time"])  # force pure Python int
            else:
                time_value = str(row["time"])  # YYYY-MM-DD string

            chart_data.append({
                "time": time_value,
                "open": float(row["open"]),
                "high": float(row["high"]),
                "low": float(row["low"]),
                "close": float(row["close"]),
            })

        print("First 5 bars sent to chart:")
        print(chart_data[:5])

        return chart_data