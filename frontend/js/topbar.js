export function initializeTopBar({ onSymbolChange, onEMAChange }) {
    const tickerInput = document.getElementById('ticker-input');
    const timeframeSelect = document.getElementById('timeframe-select');
    const chartTypeSelect = document.getElementById('chart-type-select');
    const emaButton = document.getElementById('ema-button'); // button in your HTML

    // =========================
    // SYMBOL AUTOCOMPLETE
    // =========================

    const suggestionsBox = document.createElement('div');
    suggestionsBox.id = 'symbol-suggestions';

    Object.assign(suggestionsBox.style, {
        position: 'absolute',
        background: '#111827',
        border: '1px solid #334155',
        maxHeight: '250px',
        overflowY: 'auto',
        zIndex: '9999',
        display: 'none',
        minWidth: '180px',
        boxSizing: 'border-box',
        color: '#f8fafc'
    });

    document.body.appendChild(suggestionsBox);

    function positionSuggestions() {
        const rect = tickerInput.getBoundingClientRect();

        suggestionsBox.style.left = `${rect.left + window.scrollX}px`;
        suggestionsBox.style.top = `${rect.bottom + window.scrollY + 2}px`;
        suggestionsBox.style.width = `${rect.width}px`;
    }

    function hideSuggestions() {
        suggestionsBox.style.display = 'none';
    }

    function handleChartRequest() {
    const ticker = tickerInput.value.trim().toUpperCase();
    const timeframe = timeframeSelect.value;

    if (!ticker) return;

    hideSuggestions();

    if (onSymbolChange) {
        onSymbolChange(ticker, timeframe);
    }
}

    async function fetchSuggestions() {
        const query = tickerInput.value.trim();

        if (!query) {
            hideSuggestions();
            return;
        }

        try {
            const response = await bridge.get_symbol_suggestions(query);
            const result = JSON.parse(response);

            if (!result.success || !result.data.length) {
                hideSuggestions();
                return;
            }

            suggestionsBox.innerHTML = '';

            result.data.forEach(symbol => {
                const item = document.createElement('div');

                item.textContent = symbol;

                Object.assign(item.style, {
                    padding: '8px 12px',
                    cursor: 'pointer'
                });

                item.addEventListener('mouseenter', () => {
                    item.style.background = '#1e293b';
                });

                item.addEventListener('mouseleave', () => {
                    item.style.background = 'transparent';
                });

                item.addEventListener('click', () => {
                    tickerInput.value = symbol;
                    hideSuggestions();
                    handleChartRequest();
                });

                suggestionsBox.appendChild(item);
            });

            positionSuggestions();
            suggestionsBox.style.display = 'block';

        } catch (error) {
            console.error(error);
        }
    }

    tickerInput.addEventListener('input', fetchSuggestions);

    tickerInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            handleChartRequest();
        }
    });

    timeframeSelect.addEventListener('change', handleChartRequest);
    chartTypeSelect.addEventListener('change', handleChartRequest);

    window.addEventListener('resize', positionSuggestions);

    document.addEventListener('click', (event) => {
        if (
            !suggestionsBox.contains(event.target) &&
            event.target !== tickerInput
        ) {
            hideSuggestions();
        }
    });

    // =========================
    // EMA DROPDOWN (NEW)
    // =========================

    const emaDropdown = document.createElement('div');

    Object.assign(emaDropdown.style, {
        position: 'absolute',
        background: '#111827',
        border: '1px solid #334155',
        zIndex: '9999',
        display: 'none',
        minWidth: '120px',
        color: '#f8fafc'
    });

    document.body.appendChild(emaDropdown);

    const emaOptions = [
        { label: 'EMA Off', value: 0 },
        { label: 'EMA 9', value: 9 },
        { label: 'EMA 20', value: 20 },
        { label: 'EMA 50', value: 50 },
        { label: 'EMA 100', value: 100 },
        { label: 'EMA 200', value: 200 }
    ];

    emaOptions.forEach(opt => {
        const item = document.createElement('div');

        item.textContent = opt.label;

        Object.assign(item.style, {
            padding: '8px 12px',
            cursor: 'pointer'
        });

        item.addEventListener('mouseenter', () => {
            item.style.background = '#1e293b';
        });

        item.addEventListener('mouseleave', () => {
            item.style.background = 'transparent';
        });

        item.addEventListener('click', () => {
            emaDropdown.style.display = 'none';

            if (emaButton) {
                emaButton.textContent = opt.label;
            }

            if (onEMAChange) {
                onEMAChange(opt.value);
            }
        });

        emaDropdown.appendChild(item);
    });

    function positionEMADropdown() {
        if (!emaButton) return;

        const rect = emaButton.getBoundingClientRect();

        emaDropdown.style.left = `${rect.left + window.scrollX}px`;
        emaDropdown.style.top = `${rect.bottom + window.scrollY + 2}px`;
    }

    if (emaButton) {
        emaButton.addEventListener('click', () => {
            if (emaDropdown.style.display === 'none') {
                positionEMADropdown();
                emaDropdown.style.display = 'block';
            } else {
                emaDropdown.style.display = 'none';
            }
        });
    }

    document.addEventListener('click', (event) => {
        if (
            emaButton &&
            !emaDropdown.contains(event.target) &&
            event.target !== emaButton
        ) {
            emaDropdown.style.display = 'none';
        }
    });
}