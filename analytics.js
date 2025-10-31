document.addEventListener('DOMContentLoaded', () => {
    // 1. Get transaction data from Local Storage
    const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
    const transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

    // 2. Prepare the data for the chart
    const labels = transactions.map(transaction => transaction.text);
    const data = transactions.map(transaction => transaction.amount);
    
    // Set bar colors: green for income, red for expense
    const backgroundColors = transactions.map(transaction => 
        transaction.amount > 0 ? 'rgba(46, 204, 113, 0.7)' : 'rgba(231, 76, 60, 0.7)'
    );

    // 3. Get the canvas element to draw the chart on
    const ctx = document.getElementById('transactionChart').getContext('2d');

    // 4. Create the chart
    const transactionChart = new Chart(ctx, {
        type: 'bar', // Type of chart
        data: {
            labels: labels, // The text for each transaction (e.g., "Salary", "Book")
            datasets: [{
                label: 'Amount (₹)',
                data: data, // The amount for each transaction
                backgroundColor: backgroundColors,
                borderColor: backgroundColors.map(color => color.replace('0.7', '1')), // Make border more solid
                borderWidth: 1
            }]
        },
        options: {
            indexAxis: 'y', // This is the magic line that makes the bar chart horizontal!
            responsive: true,
            plugins: {
                legend: {
                    display: false // Hide the legend as colors are self-explanatory
                },
                title: {
                    display: true,
                    text: 'All Transactions'
                }
            },
            scales: {
                x: {
                    beginAtZero: true // Ensure the x-axis starts at 0
                }
            }
        }
    });
});