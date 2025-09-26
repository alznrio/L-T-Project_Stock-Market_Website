$(document).ready(function() {
    // Sample stocks with simulated price history
    let stocks = [
        {company:"Apple Inc.", ticker:"AAPL", sector:"Technology", price:150, history:[150,152,151,153,154]},
        {company:"Microsoft Corp.", ticker:"MSFT", sector:"Technology", price:280, history:[278,279,281,280,282]},
        {company:"Tesla Inc.", ticker:"TSLA", sector:"Automotive", price:700, history:[690,695,705,700,710]},
        {company:"Amazon.com Inc.", ticker:"AMZN", sector:"E-commerce", price:3300, history:[3280,3290,3310,3300,3320]},
        {company:"Coca-Cola Co.", ticker:"KO", sector:"Beverage", price:60, history:[59,60,61,60,62]}
    ];

    function renderStocks(filter="") {
        const container = $('#stock-list');
        container.empty();
        stocks.filter(s => s.company.toLowerCase().includes(filter) || s.ticker.toLowerCase().includes(filter))
              .forEach(stock => {
            const card = `
            <div class="col-md-4 mb-3">
                <div class="card stock-card p-3" data-ticker="${stock.ticker}">
                    <h5>${stock.company} (${stock.ticker})</h5>
                    <p>Sector: ${stock.sector}</p>
                    <p>Price: $<span class="stock-price">${stock.price.toFixed(2)}</span></p>
                </div>
            </div>`;
            container.append(card);
        });
    }

    // Simulate real-time price update
    function updatePrices() {
        stocks.forEach(stock => {
            const change = (Math.random() - 0.5) * 2; // ±1
            stock.price += change;
            stock.price = parseFloat(stock.price.toFixed(2));
            // update history (keep last 10)
            stock.history.push(stock.price);
            if(stock.history.length > 10) stock.history.shift();
        });
        renderStocks($('#search').val());
    }
    setInterval(updatePrices, 3000);

    // Search functionality
    $('#search').on('input', function() {
        const value = $(this).val().toLowerCase();
        renderStocks(value);
    });

    // Show stock detail with Chart.js popup
    $(document).on('click', '.stock-card', function() {
        const ticker = $(this).data('ticker');
        const stock = stocks.find(s => s.ticker === ticker);

        const popup = window.open("", "_blank", "width=600,height=500");
        let chartLabels = stock.history.map((_, i) => `T-${stock.history.length - i}`);
        popup.document.write(`
            <html>
            <head>
                <title>${stock.company} Details</title>
                <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
            </head>
            <body class="p-3">
                <h2>${stock.company} (${stock.ticker})</h2>
                <p>Sector: ${stock.sector}</p>
                <p>Current Price: $${stock.price.toFixed(2)}</p>
                <canvas id="stockChart" width="500" height="300"></canvas>
                <script>
                    const ctx = document.getElementById('stockChart').getContext('2d');
                    new Chart(ctx, {
                        type: 'line',
                        data: {
                            labels: ${JSON.stringify(chartLabels)},
                            datasets: [{
                                label: 'Price ($)',
                                data: ${JSON.stringify(stock.history)},
                                borderColor: 'rgba(54, 162, 235, 1)',
                                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                                fill: true,
                                tension: 0.3
                            }]
                        },
                        options: {
                            scales: {
                                y: { beginAtZero: false }
                            }
                        }
                    });
                </script>
            </body>
            </html>
        `);
        popup.document.close();
    });

    // Initial render
    renderStocks();
});
