import { initController } from './chart_controller.js';

export function initializeChart(container) {
    const chart = LightweightCharts.createChart(container, {
        layout: {
            background: { color: '#111' },
            textColor: '#DDD'
        },
        grid: {
            vertLines: { color: '#222' },
            horzLines: { color: '#222' }
        }
    });

    const candleSeries = chart.addSeries(LightweightCharts.CandlestickSeries);

    initController(chart, candleSeries);

    return { chart, candleSeries };
}