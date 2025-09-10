$(document).ready(function () {
  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  function generateReport(filteredExpenses) {
    $("#chart-container").empty();

    if (filteredExpenses.length === 0) {
      $("#chart-container").html(
        "<p>No expenses found for the selected filter.</p>"
      );
      return;
    }

    let categories = {};
    let totalAmount = 0;

    // Aggregate total expenses for each category
    filteredExpenses.forEach((expense) => {
      if (!categories[expense.category]) {
        categories[expense.category] = 0;
      }
      categories[expense.category] += expense.amount;
      totalAmount += expense.amount;
    });

    let chartHTML = `<h3>Expense Summary</h3>
                     <p><strong>Total Expense: $${totalAmount.toFixed(
                       2
                     )}</strong></p>
                     <div id="progress-bars"></div>`;

    $("#chart-container").html(chartHTML);

    Object.keys(categories).forEach((category) => {
      let categoryAmount = categories[category];
      let percentage = ((categoryAmount / totalAmount) * 100).toFixed(2);

      let progressBarId = `progress-${category.replace(/\s+/g, "-")}`;

      $("#progress-bars").append(`
        <div class="progress-label">${category}: $${categoryAmount.toFixed(
        2
      )} (${percentage}%)</div>
        <div id="${progressBarId}" class="progress-bar ${category
        .toLowerCase()
        .replace(/\s+/g, "-")}">
          <div class="progress-bar-fill" style="width: ${percentage}%;"></div>
        </div>
      `);
    });
  }

  // Apply filters
  $("#apply-filters").click(function () {
    let selectedCategory = $("#filter-category").val();
    let selectedDate = $("#filter-date").val();

    let filteredExpenses = expenses.filter((expense) => {
      return (
        (selectedCategory === "all" || expense.category === selectedCategory) &&
        (!selectedDate || expense.date === selectedDate)
      );
    });

    generateReport(filteredExpenses);
  });

  generateReport(expenses);
});
