$(document).ready(function () {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }

  $("#expense-form").submit(function (event) {
    event.preventDefault();

    let name = sanitizeInput($("#expense-name").val());
    let amount = parseFloat($("#expense-amount").val());
    let category = sanitizeInput($("#expense-category").val());
    let date = $("#expense-date").val();

    if (!name || isNaN(amount) || !date) {
      alert("❌ Please fill out all fields correctly.");
      return;
    }

    let expense = { name, amount, category, date };

    if (isDuplicateExpense(expense)) {
      alert("⚠️ This expense entry already exists!");
      return;
    }

    expenses.push(expense);
    saveExpenses();

    alert("✅ Expense added successfully!");
    $("#expense-form")[0].reset();
    window.location.href = "index.html";
  });

  function isDuplicateExpense(newExpense) {
    return expenses.some(
      (expense) =>
        expense.name === newExpense.name &&
        expense.amount === newExpense.amount &&
        expense.date === newExpense.date
    );
  }

  function sanitizeInput(input) {
    return $("<div>").text(input).html();
  }
});
