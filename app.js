// 1. STATE & CONFIGURATION

// Load expenses from Local Storage on startup (or start with empty array)
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Filter states
let activeMonth = "all";     
let activeCategory = "all";  

// Category icon map — matches the Bootstrap Icons in HTML
const categoryIcons = {
  food: "bi-egg-fried",
  transport: "bi-car-front",
  bills: "bi-receipt",
  entertainment: "bi-controller",
  other: "bi-three-dots"
};

// Category display names — capitalize for the UI
const categoryLabels = {
  food: "Food",
  transport: "Transport",
  bills: "Bills",
  entertainment: "Entertainment",
  other: "Other"
};

// 2. LOCAL STORAGE
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function loadExpenses() {
  const saved = localStorage.getItem("expenses");
  expenses = saved ? JSON.parse(saved) : [];
}

// 3. FORM VALIDATION
function showError(input, message) {
  const errorSlot = input.nextElementSibling;
  if (errorSlot && errorSlot.classList.contains("form-error")) {
    errorSlot.textContent = message;
    errorSlot.classList.add("is-visible");
  }
}

function clearErrors(form) {
  form.querySelectorAll(".form-error").forEach(slot => {
    slot.textContent = "";
    slot.classList.remove("is-visible");
  });
}

function validateForm(amount, category, date) {
  let valid = true;

  if (!amount.value || parseFloat(amount.value) <= 0) {
    showError(amount, "Please enter a valid amount greater than 0.");
    valid = false;
  }

  if (!category.value) {
    showError(category, "Please select a category.");
    valid = false;
  }

  if (!date.value) {
    showError(date, "Please select a date.");
    valid = false;
  }

  return valid;
}

// 4. ADD EXPENSE
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const amountInput = document.getElementById("expense-amount");
  const categoryInput = document.getElementById("expense-category");
  const noteInput = document.getElementById("expense-note");
  const dateInput = document.getElementById("expense-date");

  clearErrors(form);

  if (!validateForm(amountInput, categoryInput, dateInput)) {
    return;
  }

  const newExpense = {
    id: Date.now(),
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    note: noteInput.value.trim(),
    date: dateInput.value
  };

  expenses.push(newExpense);
  saveExpenses();
  renderAll();

  // Reset the form
  form.reset();
  // Set the date back to today
  dateInput.valueAsDate = new Date();
}

// 5. DELETE EXPENSE
function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  saveExpenses();
  renderAll();
}

// 6. FILTERING
function getFilteredExpenses() {
  return expenses.filter(exp => {
    const matchesMonth = activeMonth === "all" || exp.date.startsWith(activeMonth);
    const matchesCategory = activeCategory === "all" || exp.category === activeCategory;
    return matchesMonth && matchesCategory;
  });
}

// 7. RENDERING — EXPENSE LIST
function renderExpenses() {
  const listContainer = document.getElementById("expense-list");
  const filtered = getFilteredExpenses();

  // Sort newest first
  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-inbox"></i>
        No expenses to show. Add one or adjust your filters.
      </div>
    `;
    return;
  }

  listContainer.innerHTML = "";

  filtered.forEach(exp => {
    const iconClass = categoryIcons[exp.category] || "bi-three-dots";
    const label = categoryLabels[exp.category] || exp.category;
    const displayNote = exp.note ? exp.note : label;

    listContainer.insertAdjacentHTML("beforeend", `
      <div class="expense-row">
        <div class="expense-icon">
          <i class="bi ${iconClass}"></i>
        </div>
        <div class="expense-info">
          <div class="expense-note">${displayNote}</div>
          <div class="expense-meta">${label} &middot; ${exp.date}</div>
        </div>
        <div class="expense-amount">₹${exp.amount.toFixed(2)}</div>
        <button type="button" class="expense-delete" data-id="${exp.id}" aria-label="Delete expense">
          <i class="bi bi-trash"></i>
        </button>
      </div>
    `);
  });
}

// 8. RENDERING — SUMMARY
function renderSummary() {
  const filtered = getFilteredExpenses();

  // Total amount — reduce
  const total = filtered.reduce((sum, exp) => sum + exp.amount, 0);
  document.getElementById("total-amount").textContent = `₹${total.toFixed(2)}`;

  // Total count
  document.getElementById("total-count").textContent = filtered.length;

  // Top category — reduce to a map, then find max
  if (filtered.length === 0) {
    document.getElementById("top-category").textContent = "—";
    return;
  }

  const totalsByCategory = filtered.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const topCategory = Object.keys(totalsByCategory).reduce((a, b) =>
    totalsByCategory[a] > totalsByCategory[b] ? a : b
  );

  document.getElementById("top-category").textContent = categoryLabels[topCategory] || topCategory;
}

// 9. RENDER ALL
function renderAll() {
  renderExpenses();
  renderSummary();
}

// 10. EVENT LISTENERS
document.addEventListener("DOMContentLoaded", () => {
  loadExpenses();

  // Set default date to today
  const dateInput = document.getElementById("expense-date");
  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }

  // Form submit
  document.getElementById("expense-form").addEventListener("submit", handleFormSubmit);

  // Delete expense (event delegation)
  document.getElementById("expense-list").addEventListener("click", (event) => {
    const deleteBtn = event.target.closest(".expense-delete");
    if (!deleteBtn) return;
    const id = parseInt(deleteBtn.dataset.id, 10);
    deleteExpense(id);
  });

  // Month filter
  document.getElementById("filter-month").addEventListener("change", (event) => {
    activeMonth = event.target.value || "all";
    renderAll();
  });

  // Category filter (event delegation)
  document.getElementById("category-filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".category-filter");
    if (!btn) return;

    // Update active state
    document.querySelectorAll(".category-filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    activeCategory = btn.dataset.category;
    renderAll();
  });

  // Clear filters
  document.getElementById("clear-filters").addEventListener("click", () => {
    activeMonth = "all";
    activeCategory = "all";

    document.getElementById("filter-month").value = "";

    document.querySelectorAll(".category-filter").forEach(b => b.classList.remove("active"));
    document.querySelector('.category-filter[data-category="all"]').classList.add("active");

    renderAll();
  });

  // Initial render
  renderAll();
});