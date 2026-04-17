import { loadChartData } from './chart_loader.js';
import { applyEMA, initIndicators } from './indicators/indicator_manager.js';

let chart = null;
let candleSeries = null;

let currentData = [];
let currentSymbol = null;
let currentTimeframe = null;
let currentEMA = 20;

export function initController(chartInstance, candleSeriesInstance) {
    chart = chartInstance;
    candleSeries = candleSeriesInstance;

    initIndicators(chart);
}

export async function loadChart(symbol, timeframe) {
    currentSymbol = symbol;
    currentTimeframe = timeframe;

    const data = await loadChartData(symbol, timeframe);

    currentData = data;
    candleSeries.setData(data);

    applyEMA(currentData, currentEMA);
    applyDefaultView();
}

export function setEMA(period) {
    currentEMA = period;
    applyEMA(currentData, period);
}

export function resetView() {
    applyDefaultView();
}

function applyDefaultView() {
    if (!chart || currentData.length === 0) return;

    chart.timeScale().setVisibleLogicalRange({
        from: currentData.length - 400,
        to: currentData.length + 20
    });
}