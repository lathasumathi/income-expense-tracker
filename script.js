// =========================================
// Income & Expense Tracker - script.js
// =========================================

// --- State ---
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
let currentFilter = 'all';

// --- DOM Elements ---
const transactionForm = document.getElementById('transactionForm');
const descriptionInput = document.getElementById('description');
const amountInput = document.getElementById('amount');
const typeSelect = document.getElementById('type');
const categorySelect = document.getElementById('category');
const dateInput = document.getElementById('date');
const formMessage = document.getElementById('formMessage');
const transactionList = document.getElementById('transactionList');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpensesEl = document.getElementById('totalExpenses');
const currentBalanceEl = document.getElementById('currentBalance');
const filterBtns = document.querySelectorAll('.filter-btn');
const emptyState = document.getElementById('emptyState');
const transactionsTable = document.getElementById('transactionsTable');
const exportBtn = document.getElementById('exportBtn');
const themeToggle = document.getElementById('themeToggle');
const themeToggleSettings = document.getElementById('themeToggleSettings');
const menuToggle = document.getElementById('menuToggle');
const closeSidebar = document.getElementById('closeSidebar');
const sidebar = document.getElementById('sidebar');
const mobileOverlay = document.getElementById('mobileOverlay');
const navLinks = document.querySelectorAll('.nav-link');
const pageSections = document.querySelectorAll('.page-section');
const pageTitle = document.getElementById('pageTitle');
const exportBtnSettings = document.getElementById('exportBtnSettings');
const clearDataBtn = document.getElementById('clearDataBtn');

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  // Set default date to today
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;

  // Render transactions
  renderTransactions();
  updateSummary();

  // Event Listeners
  transactionForm.addEventListener('submit', handleAddTransaction);
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => handleFilter(btn));
  });
  exportBtn.addEventListener('click', exportToCSV);
  themeToggle.addEventListener('click', toggleDarkMode);
  themeToggleSettings.addEventListener('click', toggleDarkMode);
  exportBtnSettings.addEventListener('click', exportToCSV);
  clearDataBtn.addEventListener('click', clearAllData);
  menuToggle.addEventListener('click', toggleSidebar);
  closeSidebar.addEventListener('click', closeSidebarMenu);
  mobileOverlay.addEventListener('click', closeSidebarMenu);

  // Navigation link clicks
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.getAttribute('data-section');
      switchSection(section);
    });
  });

  // Load theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i> <span>Light Mode</span>';
  }
});

// =========================================
// Add Transaction
// =========================================
function handleAddTransaction(e) {
  e.preventDefault();

  // Clear previous messages
  formMessage.style.display = 'none';
  formMessage.className = 'form-message';

  // Get form values
  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;
  const category = categorySelect.value;
  const date = dateInput.value;

  // --- Validation ---
  if (!description || !amount || !type || !date) {
    showFormMessage('Please fill in all required fields.', 'error');
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    showFormMessage('Amount must be a positive number.', 'error');
    return;
  }

  // Create transaction object
  const transaction = {
    id: Date.now().toString(),
    description,
    amount,
    type,
    category,
    date,
    createdAt: new Date().toISOString()
  };

  // Add to array
  transactions.push(transaction);

  // Save to localStorage
  saveToLocalStorage();

  // Re-render
  renderTransactions();
  updateSummary();

  // Show success message
  showFormMessage('Transaction added successfully!', 'success');

  // Reset form
  transactionForm.reset();
  dateInput.value = new Date().toISOString().split('T')[0];
}

// =========================================
// Delete Transaction
// =========================================
function handleDeleteTransaction(id) {
  if (!confirm('Are you sure you want to delete this transaction?')) {
    return;
  }

  // Remove from array using filter
  transactions = transactions.filter(t => t.id !== id);

  // Save to localStorage
  saveToLocalStorage();

  // Re-render
  renderTransactions();
  updateSummary();
}

// =========================================
// Filter Transactions
// =========================================
function handleFilter(btn) {
  // Update active button
  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Set filter
  currentFilter = btn.getAttribute('data-filter');

  // Re-render
  renderTransactions();
}

// =========================================
// Render Transactions
// =========================================
function renderTransactions() {
  // Clear table body
  transactionList.innerHTML = '';

  // Filter transactions
  let filtered = transactions;
  if (currentFilter === 'income') {
    filtered = transactions.filter(t => t.type === 'income');
  } else if (currentFilter === 'expense') {
    filtered = transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    filtered = transactions.filter(t => t.type === 'expense');
  } else {
    // Sort all by date descending
    filtered = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // Show empty state if no transactions
  if (filtered.length === 0) {
    emptyState.style.display = 'block';
    transactionsTable.style.display = 'none';
    return;
  }

  emptyState.style.display = 'none';
  transactionsTable.style.display = 'table';

  // Generate table rows using map
  filtered.forEach(transaction => {
    const row = document.createElement('tr');
    const typeClass = transaction.type;
    const amountSign = transaction.type === 'income' ? '+' : '-';

    row.innerHTML = `
      <td>${escapeHtml(transaction.description)}</td>
      <td>${capitalizeFirst(transaction.category)}</td>
      <td>${formatDate(transaction.date)}</td>
      <td><span class="type-badge ${typeClass}">${capitalizeFirst(transaction.type)}</span></td>
      <td class="amount-cell ${typeClass}">${amountSign} ${formatCurrency(transaction.amount)}</td>
      <td>
        <button class="btn-delete" onclick="handleDeleteTransaction('${transaction.id}')">
          <i class="fas fa-trash"></i> Delete
        </button>
      </td>
    `;
    transactionList.appendChild(row);
  });
}

// =========================================
// Update Summary Cards
// =========================================
function updateSummary() {
  // Calculate totals using reduce
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  // Update DOM
  totalIncomeEl.textContent = formatCurrency(totalIncome);
  totalExpensesEl.textContent = formatCurrency(totalExpenses);
  currentBalanceEl.textContent = formatCurrency(balance);

  // Color balance based on positive/negative
  if (balance < 0) {
    currentBalanceEl.style.color = 'var(--danger-red)';
  } else {
    currentBalanceEl.style.color = 'var(--primary-green-dark)';
  }
}

// =========================================
// Helper: Show Form Message
// =========================================
function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
  formMessage.style.display = 'block';

  // Auto-hide after 5 seconds
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 5000);
}

// =========================================
// Helper: Save to LocalStorage
// =========================================
function saveToLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions));
}

// =========================================
// Helper: Format Currency
// =========================================
function formatCurrency(amount) {
  return amount.toFixed(2);
}

// =========================================
// Helper: Format Date
// =========================================
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// =========================================
// Helper: Escape HTML (prevent XSS)
// =========================================
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// =========================================
// Helper: Capitalize First Letter
// =========================================
function capitalizeFirst(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// =========================================
// Switch Section (Sidebar Navigation)
// =========================================
function switchSection(sectionName) {
  // Hide all page sections
  pageSections.forEach(section => {
    section.classList.remove('active');
  });

  // Show the selected section
  const targetSection = document.getElementById(`${sectionName}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update active nav link
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === sectionName) {
      link.classList.add('active');
    }
  });

  // Update page title
  const titles = {
    dashboard: 'Dashboard',
    'add-transaction': 'Add Transaction',
    history: 'Transaction History',
    settings: 'Settings'
  };
  pageTitle.textContent = titles[sectionName] || 'Income & Expense Tracker';

  // Close sidebar on mobile after selection
  sidebar.classList.remove('active');
  mobileOverlay.classList.remove('active');

  // Re-render if going to history section
  if (sectionName === 'history') {
    renderTransactions();
    updateSummary();
  }
}

// =========================================
// Clear All Data
// =========================================
function clearAllData() {
  if (!confirm('Are you sure you want to delete all transactions? This cannot be undone.')) {
    return;
  }

  transactions = [];
  saveToLocalStorage();
  renderTransactions();
  updateSummary();
  showFormMessage('All transactions cleared.', 'success');
}

// =========================================
// Dark Mode Toggle
// =========================================
function toggleDarkMode() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i> <span>Dark Mode</span>';
    themeToggleSettings.innerHTML = '<i class="fas fa-moon"></i> <span>Toggle Dark/Light Mode</span>';
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i> <span>Light Mode</span>';
    themeToggleSettings.innerHTML = '<i class="fas fa-sun"></i> <span>Toggle Dark/Light Mode</span>';
  }
}

// =========================================
// Sidebar Toggle (Mobile)
// =========================================
function toggleSidebar() {
  sidebar.classList.toggle('active');
  mobileOverlay.classList.toggle('active');
}

function closeSidebarMenu() {
  sidebar.classList.remove('active');
  mobileOverlay.classList.remove('active');
}

// =========================================
// Export to CSV
// =========================================
function exportToCSV() {
  if (transactions.length === 0) {
    showFormMessage('No transactions to export.', 'error');
    return;
  }

  // Build CSV content
  const headers = ['Description', 'Category', 'Date', 'Type', 'Amount'];
  const rows = transactions.map(t => [
    `"${t.description}"`,
    `"${t.category}"`,
    t.date,
    t.type,
    t.amount
  ]);

  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.join(',') + '\n';
  });

  // Create download link
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('href', url);
  a.setAttribute('download', 'transactions.csv');
  a.click();
  window.URL.revokeObjectURL(url);

  showFormMessage('Transactions exported to CSV!', 'success');
}