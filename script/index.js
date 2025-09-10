$(document).ready(function () {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let sessionExpenses = JSON.parse(sessionStorage.getItem("expenses")) || [];
  let budgetLimit = localStorage.getItem("budgetLimit")
    ? parseFloat(localStorage.getItem("budgetLimit"))
    : 0;

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
    sessionStorage.setItem("expenses", JSON.stringify(expenses)); // Sync session storage
  }

  function calculateTotalExpenses() {
    return expenses.reduce(
      (sum, expense) => sum + parseFloat(expense.amount),
      0
    );
  }

  function updateBudgetDisplay() {
    let totalExpenses = calculateTotalExpenses();
    let remainingBudget = budgetLimit - totalExpenses;

    $("#total-expenses").text(`$${totalExpenses.toFixed(2)}`);
    $("#remaining-budget").text(
      budgetLimit > 0 ? `$${remainingBudget.toFixed(2)}` : "Not Set"
    );
  }

  // Navigation functionality
  $("nav a").click(function (event) {
    let targetPage = $(this).attr("href");
    if (targetPage !== "#") {
      window.location.href = targetPage;
    }
  });

  // Expense form submission handling
  $("#expense-form").submit(function (event) {
    event.preventDefault();

    let name = sanitizeInput($("#expense-name").val());
    let amount = parseFloat($("#expense-amount").val());
    let category = sanitizeInput($("#expense-category").val());
    let date = $("#expense-date").val();

    if (!name || isNaN(amount) || !date) {
      alert("Please fill out all fields correctly.");
      return;
    }

    let expense = { name, amount, category, date };

    if (isDuplicateExpense(expense)) {
      alert("This expense entry already exists!");
      return;
    }

    expenses.push(expense);
    sessionExpenses.push(expense);
    saveExpenses();

    alert("Expense added successfully!");
    $("#expense-form")[0].reset();

    addExpenseToDashboard(expense);
    updateBudgetDisplay();
  });

  // Function to add expense to dashboard list
  function addExpenseToDashboard(expense) {
    let expenseItem = `<div class='expense-item'>
                <p><strong>${expense.name}</strong> - $${expense.amount.toFixed(
      2
    )}</p>
                <p>Category: ${expense.category} | Date: ${expense.date}</p>
            </div>`;
    $("#dashboard").append(expenseItem);
  }

  // Load expenses from session storage on page load
  function loadSessionExpenses() {
    if (sessionExpenses.length > 0) {
      sessionExpenses.forEach((expense) => {
        addExpenseToDashboard(expense);
      });
    }
  }

  loadSessionExpenses();
  updateBudgetDisplay(); // Ensure budget & total expenses are displayed on page load

  // Check for duplicate expenses
  function isDuplicateExpense(newExpense) {
    return expenses.some(
      (expense) =>
        expense.name === newExpense.name &&
        expense.amount === newExpense.amount &&
        expense.date === newExpense.date
    );
  }

  // Function to sanitize input
  function sanitizeInput(input) {
    return $("<div>").text(input).html();
  }

  // Clear all expenses with confirmation
  $("#clear-expenses").click(function () {
    if (
      confirm(
        "Are you sure you want to clear all expenses? This action cannot be undone."
      )
    ) {
      localStorage.removeItem("expenses");
      sessionStorage.removeItem("expenses");
      location.reload();
    }
  });
});
