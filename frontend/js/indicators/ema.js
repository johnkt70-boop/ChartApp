export function calculateEMA(data, period) {
    const k = 2 / (period + 1);
    let ema = [];

    if (!data || data.length === 0) return ema;

    let prevEma = data[0].close;

    for (let i = 0; i < data.length; i++) {
        const price = data[i].close;

        const value = i === 0
            ? price
            : (price * k + prevEma * (1 - k));

        ema.push({
            time: data[i].time,
            value: value
        });

        prevEma = value;
    }

    return ema;
}