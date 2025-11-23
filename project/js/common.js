// Global variables
let appData = {
  customers: [],
  employees: [],
  suppliers: [],
  items: [],
};

// Load component
function loadComponent(componentId, filePath) {
  fetch(filePath)
    .then(response => response.text())
    .then(html => {
      document.getElementById(componentId).innerHTML = html;
    })
    .catch(error => console.error('Error loading component:', error));
}

// Load data from JSON file
async function loadData() {
  try {
    const response = await fetch("data/data.json");
    if (!response.ok) throw new Error("Failed to load data");
    appData = await response.json();
    updateCurrentPageData();
    showNotification("تم تحميل البيانات بنجاح", "success");
  } catch (error) {
    console.error("Error loading data:", error);
    showNotification("فشل تحميل البيانات", "error");
  }
}

// Update current page data (to be overridden in each page)
function updateCurrentPageData() {
  // This will be implemented in each page's script
}

// Update current date
function updateDate() {
  const date = new Date();
  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  };
  const dateElement = document.getElementById("currentDate");
  if (dateElement) {
    dateElement.textContent = date.toLocaleDateString("ar-SA", options);
  }
}

// Show notification
function showNotification(message, type) {
  const notification = document.createElement("div");
  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";
  notification.className = `fixed top-4 left-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 fade-in`;
  notification.innerHTML = `
    <div class="flex items-center">
      <i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"} ml-2"></i>
      <span>${message}</span>
    </div>
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Initialize common components and data
document.addEventListener("DOMContentLoaded", function () {
  updateDate();
  setInterval(updateDate, 60000);
  loadData();
});
// Load transaction modal component
function loadTransactionModal() {
  fetch('components/transaction-modal.html')
    .then(response => response.text())
    .then(html => {
      const modalContainer = document.createElement('div');
      modalContainer.innerHTML = html;
      document.body.appendChild(modalContainer);
      
      // Setup event listeners for the modal
      setupTransactionModal();
    })
    .catch(error => console.error('Error loading transaction modal:', error));
}

// Setup transaction modal event listeners
function setupTransactionModal() {
  // Close button
  document.getElementById('trans-close-btn').addEventListener('click', function() {
    document.getElementById('transaction-modal').classList.add('hidden');
  });
  
  // Toggle between invoice and payment
  document.getElementById('btn-type-invoice').addEventListener('click', function() {
    this.classList.add('bg-white', 'text-emerald-600');
    this.classList.remove('text-gray-500');
    document.getElementById('btn-type-payment').classList.remove('bg-white', 'text-emerald-600');
    document.getElementById('btn-type-payment').classList.add('text-gray-500');
    document.getElementById('invoice-section').classList.remove('hidden');
    document.getElementById('payment-section').classList.add('hidden');
  });
  
  document.getElementById('btn-type-payment').addEventListener('click', function() {
    this.classList.add('bg-white', 'text-emerald-600');
    this.classList.remove('text-gray-500');
    document.getElementById('btn-type-invoice').classList.remove('bg-white', 'text-emerald-600');
    document.getElementById('btn-type-invoice').classList.add('text-gray-500');
    document.getElementById('invoice-section').classList.add('hidden');
    document.getElementById('payment-section').classList.remove('hidden');
  });
  
  // Add item to invoice
  document.getElementById('btn-add-item').addEventListener('click', function() {
    const itemName = document.getElementById('item-search').value;
    const itemPrice = parseFloat(document.getElementById('item-price').value) || 0;
    const itemQty = parseInt(document.getElementById('item-qty').value) || 1;
    
    if (!itemName || itemPrice <= 0 || itemQty <= 0) {
      showNotification('يرجى إدخال بيانات الصنف بشكل صحيح', 'error');
      return;
    }
    
    const item = {
      id: Date.now(),
      name: itemName,
      price: itemPrice,
      quantity: itemQty,
      total: itemPrice * itemQty
    };
    
    // Add to invoice items (this will be handled by each page)
    if (window.addInvoiceItem) {
      window.addInvoiceItem(item);
    }
    
    // Reset form
    document.getElementById('item-search').value = '';
    document.getElementById('item-price').value = '';
    document.getElementById('item-qty').value = '1';
  });
  
  // Update total when direct amount changes
  document.getElementById('direct-amount').addEventListener('input', function() {
    const amount = parseFloat(this.value) || 0;
    document.getElementById('total-display').textContent = amount.toFixed(2);
  });
  
  // Save transaction
  document.getElementById('btn-save-transaction').addEventListener('click', function() {
    if (window.saveTransaction) {
      window.saveTransaction();
    }
  });
}