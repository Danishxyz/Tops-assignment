
import { formatRupees, sumAmounts } from "./utils.js";
import categories, { CATEGORY_COLORS } from "./categories.js";
import { loadExpenses, saveExpenses } from "./storage.js";
import { checkBudget } from "./budget.js";

const categorySelect = document.getElementById("category");
const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");
const budgetStatus = document.getElementById("budgetStatus");

const budgetLimit = 10000;

let expenses = loadExpenses();

function loadCategories() {
    categories.forEach(category => {
        const option = document.createElement("option");

        option.value = category;
        option.textContent = category;
        option.style.color = CATEGORY_COLORS[category];

        categorySelect.appendChild(option);
    });
}

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach(expense => {
        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        const amountCell = document.createElement("td");
        const categoryCell = document.createElement("td");

        titleCell.textContent = expense.title;
        amountCell.textContent = formatRupees(expense.amount);
        categoryCell.textContent = expense.category;
        categoryCell.style.color = CATEGORY_COLORS[expense.category];

        row.appendChild(titleCell);
        row.appendChild(amountCell);
        row.appendChild(categoryCell);

        expenseList.appendChild(row);
    });

    updateTotal();
}

function updateTotal() {
    const amounts = expenses.map(expense => expense.amount);

    const total = sumAmounts(amounts);

    totalDisplay.textContent = formatRupees(total);

    const status = checkBudget(total, budgetLimit);

    budgetStatus.textContent = status;

    if (status === "Within budget") {
        budgetStatus.style.color = "green";
    } else {
        budgetStatus.style.color = "red";
    }
}

expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = categorySelect.value;

    if (!title || amount <= 0 || !category) {
        return;
    }

    const newExpense = {
        title: title,
        amount: amount,
        category: category
    };

    expenses.push(newExpense);

    saveExpenses(expenses);

    displayExpenses();

    expenseForm.reset();
});

loadCategories();

if (expenses.length === 0) {
    expenses = [
        { title: "Breakfast", amount: 100, category: "Food" },
        { title: "Bus Ticket", amount: 250, category: "Travel" },
        { title: "Mobile Recharge", amount: 500, category: "Recharge" },
        { title: "Shopping", amount: 1200, category: "Other" },
        { title: "Monthly Rent", amount: 5000, category: "Rent" },
        { title: "Snacks", amount: 40, category: "Food" }
    ];

    saveExpenses(expenses);
}

displayExpenses();
