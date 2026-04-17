import os

PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Data paths
DATA_PATHS = {
    "1m": r"C:\Data\1m",
    "5m": r"C:\Data\5m",
    "15m": r"C:\Data\15m",
    "30m": r"C:\Data\30m",
    "Daily": r"C:\Data\Daily",
    "Weekly": r"C:\Data\Weekly",
    "Monthly": r"C:\Data\Monthly",
}

# Symbols file
SYMBOLS_FILE = r"C:\ChartApp\symbols.txt"

# Chart rules
DEFAULT_BARS_TO_LOAD = 500
DEFAULT_VISIBLE_BARS = 100
RIGHT_MARGIN_BARS = 20
HIGH_MARGIN_PERCENT = 10
LOW_MARGIN_PERCENT = 10

# Theme
THEME = {
    "background": "#0f172a",
    "panel": "#111827",
    "grid": "#1e293b",
    "text": "#f8fafc",
    "border": "#334155",
}