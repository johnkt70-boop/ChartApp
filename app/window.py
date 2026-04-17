import os
from PySide6.QtCore import QUrl
from PySide6.QtWidgets import QMainWindow
from PySide6.QtWebChannel import QWebChannel
from PySide6.QtWebEngineWidgets import QWebEngineView

from app.bridge import Bridge


class MainWindow(QMainWindow):
    def __init__(self):
        super().__init__()

        self.setWindowTitle("ChartApp")
        self.resize(1600, 900)

        self.browser = QWebEngineView()
        self.setCentralWidget(self.browser)

        self.setup_bridge()
        self.load_frontend()

    def setup_bridge(self):
        self.channel = QWebChannel()
        self.bridge = Bridge()

        self.channel.registerObject("bridge", self.bridge)
        self.browser.page().setWebChannel(self.channel)

    def load_frontend(self):
        project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        html_path = os.path.join(project_root, "frontend", "index.html")

        self.browser.setUrl(QUrl.fromLocalFile(html_path))