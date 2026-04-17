import { initializeChart } from './chart_init.js';
import { loadChart, setEMA } from './chart_controller.js';
import { initializeTopBar } from './topbar.js';

async function initializeApp() {
    const container = document.getElementById('chart');

    const { chart, candleSeries } = initializeChart(container);

    initializeTopBar({
        onSymbolChange: (symbol, timeframe) => {
            loadChart(symbol, timeframe);
        },
        onEMAChange: (period) => {
            setEMA(period);
        }
    });

    // Initial load
    await loadChart("AAPL", "1D");
}

initializeApp();