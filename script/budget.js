$(document).ready(function () {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let budgetLimit = localStorage.getItem("budgetLimit")
    ? parseFloat(localStorage.getItem("budgetLimit"))
    : 0;

  function saveBudget() {
    localStorage.setItem("budgetLimit", budgetLimit);
  }

  function calculateTotalExpenses() {
    return expenses.reduce(
      (sum, expense) => sum + parseFloat(expense.amount || 0),
      0
    );
  }

  function updateBudgetDisplay() {
    let totalExpenses = calculateTotalExpenses();

    if (budgetLimit === 0) {
      $("#remaining-budget").text("Not Set");
      $("#budget-bar").css("width", "0%").hide();
      return;
    }

    let remainingBudget = budgetLimit - totalExpenses;
    $("#remaining-budget").text(`$${remainingBudget.toFixed(2)}`);

    let percentageSpent = (totalExpenses / budgetLimit) * 100;
    percentageSpent = Math.min(percentageSpent, 100); // Ensure it does not exceed 100%

    // Ensure budget bar is visible and updates properly
    $("#budget-bar").css({
      width: `${percentageSpent}%`,
      display: "block",
      transition: "width 0.5s ease-in-out",
    });

    // Change bar color based on spending
    if (percentageSpent >= 100) {
      $("#budget-bar").css("background", "red");
    } else if (percentageSpent >= 75) {
      $("#budget-bar").css("background", "orange");
    } else {
      $("#budget-bar").css("background", "#27ae60");
    }
  }

  $("#set-budget").click(function () {
    let newBudget = parseFloat($("#budget-limit").val());

    // Prevent invalid inputs
    if (isNaN(newBudget) || newBudget <= 0) {
      alert("❌ Please enter a valid budget amount.");
      return;
    }

    budgetLimit = newBudget;
    saveBudget();
    updateBudgetDisplay();
    alert(`✅ Budget set to $${newBudget}`);

    // Ensure budget input is reset
    $("#budget-limit").val("");
  });

  // Ensure budget updates on page load
  updateBudgetDisplay();
});
