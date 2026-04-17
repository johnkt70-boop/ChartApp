// frontend/js/chart_loader.js

export async function loadChartData(symbol, timeframe) {
    try {
        const response = await bridge.get_chart_data(symbol, timeframe);
        const result = JSON.parse(response);

        if (!result.success) {
            console.error(result.error);
            return [];
        }

        return result.data;

    } catch (error) {
        console.error("Data load error:", error);
        return [];
    }
}