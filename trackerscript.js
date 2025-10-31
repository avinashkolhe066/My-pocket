// --- DOM Element Selectors ---
const balance = document.getElementById("balance");
const money_plus = document.getElementById("money-plus");
const money_minus = document.getElementById("money-minus");
const list = document.getElementById("list");
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

// ✅ New fields for Date and Mode of Payment
const date = document.getElementById("date");
const mode = document.getElementById("mode");

// --- State Management ---
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

/**
 * @description Adds a new transaction from the form data.
 * @param {Event} e - The form submission event.
 */
function addTransaction(e) {
    e.preventDefault();

    // Validation
    if (
        text.value.trim() === '' ||
        amount.value.trim() === '' ||
        date.value.trim() === '' ||
        mode.value.trim() === ''
    ) {
        alert('Please fill out all fields (Text, Amount, Date, and Mode of Payment)');
    } else {
        const transaction = {
            id: generateID(),
            text: text.value,
            amount: +amount.value, // '+' converts string to number
            date: date.value,
            mode: mode.value
        };

        transactions.push(transaction);
        updateLocalStorage();

        // Redirect back to the main page to see the result
        window.location.href = 'index.html';
    }
}

/**
 * @description Renders a single transaction item to the DOM.
 * @param {object} transaction - The transaction object {id, text, amount, date, mode}.
 */
function addTransactionDOM(transaction) {
    const sign = transaction.amount < 0 ? "-" : "+";
    const item = document.createElement("li");
    item.classList.add(transaction.amount < 0 ? "minus" : "plus");

    // ✅ Display text, amount, date, and mode of payment
    item.innerHTML = `
        <div>
            <strong>${transaction.text}</strong> 
            <br>
            <small>${transaction.date} | ${transaction.mode}</small>
        </div>
        <span>${sign}&#8377;${Math.abs(transaction.amount)}</span>
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
    `;

    list.appendChild(item);
}

/**
 * @description Updates the balance, income, and expense totals in the DOM.
 */
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (amounts
        .filter(item => item < 0)
        .reduce((acc, item) => (acc += item), 0) * -1)
        .toFixed(2);

    balance.innerHTML = `&#8377;${total}`;
    money_plus.innerHTML = `+&#8377;${income}`;
    money_minus.innerHTML = `-&#8377;${expense}`;
}

/**
 * @description Removes a transaction by its ID.
 * @param {number} id - The ID of the transaction to remove.
 */
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init(); // Re-initialize the app to update the DOM
}

/**
 * @description Saves the current transactions array to local storage.
 */
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

/**
 * @description Generates a random ID for a new transaction.
 * @returns {number} A random number.
 */
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

/**
 * @description Initializes the application by populating the DOM.
 */
function init() {
    if (list) {
        list.innerHTML = "";
        transactions.forEach(addTransactionDOM);
        updateValues();
    }
}

// --- Event Listeners & Initialization ---
if (list) {
    init();
}

if (form) {
    form.addEventListener('submit', addTransaction);
}

// --- Clear History Button Logic ---
const clearBtn = document.getElementById('clear-btn');

if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    const isConfirmed = confirm('Are you sure you want to delete all transactions? This action cannot be undone.');

    if (isConfirmed) {
      localStorage.removeItem('transactions');
      window.location.reload();
    }
  });
}
