import os
import pandas as pd
from app.config import DATA_PATHS


class CSVLoader:
    def __init__(self):
        self.data_paths = DATA_PATHS

    def load_csv_data(self, ticker, timeframe):
        folder_path = self.data_paths.get(timeframe)

        if not folder_path:
            raise ValueError(f"Unsupported timeframe: {timeframe}")

        file_path = os.path.join(folder_path, f"{ticker}.csv")

        print(f"Looking for file: {file_path}")

        if not os.path.exists(file_path):
            raise FileNotFoundError(f"CSV file not found: {file_path}")

        df = pd.read_csv(file_path)

        print("CSV loaded successfully")
        print("Columns:", df.columns.tolist())

        if "datetime" not in df.columns:
            raise ValueError("CSV must contain 'datetime' column")

        required_columns = ["open", "high", "low", "close"]
        missing_columns = [col for col in required_columns if col not in df.columns]

        if missing_columns:
            raise ValueError(
                f"Missing required columns: {', '.join(missing_columns)}"
            )

        df = df.dropna(subset=["datetime"] + required_columns)

        df["datetime"] = pd.to_datetime(df["datetime"])

        intraday_timeframes = ["1m", "5m", "15m", "30m"]

        if timeframe in intraday_timeframes:
         df["time"] = df["datetime"].apply(lambda x: int(x.timestamp()))
        else:
         df["time"] = df["datetime"].dt.strftime("%Y-%m-%d")

        print("Time conversion complete")
        print(df[["time", "open", "high", "low", "close"]].head())

        return df