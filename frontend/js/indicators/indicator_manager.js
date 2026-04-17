import { calculateEMA } from './ema.js';

let chart = null;
let indicators = {};

export function initIndicators(chartInstance) {
    chart = chartInstance;
}

export function applyEMA(data, period) {
    removeIndicator("ema");

    if (!chart || !data || data.length === 0) return;

    const emaData = calculateEMA(data, period);

    const series = chart.addSeries(LightweightCharts.LineSeries, {
        color: 'orange',
        lineWidth: 2,
        priceLineVisible: false
    });

    series.setData(emaData);

    indicators["ema"] = {
        series,
        period
    };
}

export function removeIndicator(name) {
    if (!indicators[name]) return;

    chart.removeSeries(indicators[name].series);
    delete indicators[name];
}