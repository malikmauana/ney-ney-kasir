// Data Storage
let products = [
    { id: 1, name: 'Donut Strawberry', price: 15000, stock: 50, icon: '🍓' },
    { id: 2, name: 'Donut Coklat', price: 15000, stock: 45, icon: '🍫' },
    { id: 3, name: 'Donut Vanilla', price: 15000, stock: 60, icon: '🤍' },
    { id: 4, name: 'Donut Rainbow', price: 20000, stock: 30, icon: '🌈' },
    { id: 5, name: 'Kopi Espresso', price: 25000, stock: 100, icon: '☕' },
    { id: 6, name: 'Kopi Latte', price: 28000, stock: 90, icon: '🥛' },
    { id: 7, name: 'Kopi Cappuccino', price: 28000, stock: 85, icon: '☕' },
    { id: 8, name: 'Smoothie Berry', price: 22000, stock: 40, icon: '🫐' },
];

let costPrices = []; // { productId, costPrice }
let cart = [];
let transactions = [];
let initialModal = 0;
let totalRevenue = 0;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    renderProducts();
    renderProductsTable();
    renderCostPriceDropdown();
    renderCostPriceTable();
    setupEventListeners();
    updateDisplay();
});

// Event Listeners
function setupEventListeners() {
    // Tab Navigation
    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.addEventListener('click', switchTab);
    });

    // Cart Updates
    document.getElementById('discountPercent').addEventListener('change', updateTotal);
    document.getElementById('paymentAmount').addEventListener('input', updateChange);
}

function switchTab(e) {
    const tabName = e.currentTarget.dataset.tab;
    
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.menu-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    e.currentTarget.classList.add('active');
    
    // Update specific displays when switching to costprice tab
    if (tabName === 'costprice') {
        renderCostPriceDropdown();
        renderCostPriceTable();
        updateCostPriceSummary();
    }
}

// Product Management
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <div class="product-name">${product.name}</div>
            <div class="product-price">Rp ${formatPrice(product.price)}</div>
            <div class="product-stock">Stok: ${product.stock}</div>
            <button class="add-btn" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                ${product.stock === 0 ? 'Habis' : 'Beli'}
            </button>
        `;
        grid.appendChild(card);
    });
}

function renderProductsTable() {
    const tbody = document.getElementById('productsTable');
    tbody.innerHTML = '';
    
    products.forEach(product => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td class="icon-cell">${product.icon}</td>
            <td>${product.name}</td>
            <td>Rp ${formatPrice(product.price)}</td>
            <td>${product.stock}</td>
            <td>
                <div class="table-actions">
                    <button class="edit-btn" onclick="editProduct(${product.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteProduct(${product.id})">Hapus</button>
                </div>
            </td>
        `;
    });
}

function addProduct() {
    const name = document.getElementById('productName').value.trim();
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const icon = document.getElementById('productIcon').value.trim();
    
    if (!name || !price || !stock || !icon) {
        alert('Semua field harus diisi!');
        return;
    }
    
    const newProduct = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        name,
        price,
        stock,
        icon
    };
    
    products.push(newProduct);
    saveToStorage();
    renderProducts();
    renderProductsTable();
    renderCostPriceDropdown();
    
    // Clear form
    document.getElementById('productName').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productStock').value = '';
    document.getElementById('productIcon').value = '🍩';
    
    alert('Produk berhasil ditambahkan!');
}

function deleteProduct(id) {
    if (confirm('Yakin ingin menghapus produk ini?')) {
        products = products.filter(p => p.id !== id);
        costPrices = costPrices.filter(cp => cp.productId !== id);
        saveToStorage();
        renderProducts();
        renderProductsTable();
        renderCostPriceDropdown();
        renderCostPriceTable();
    }
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const newName = prompt('Nama Produk:', product.name);
    const newPrice = prompt('Harga:', product.price);
    const newStock = prompt('Stok:', product.stock);
    const newIcon = prompt('Icon:', product.icon);
    
    if (newName && newPrice && newStock && newIcon) {
        product.name = newName;
        product.price = parseFloat(newPrice);
        product.stock = parseInt(newStock);
        product.icon = newIcon;
        saveToStorage();
        renderProducts();
        renderProductsTable();
        renderCostPriceTable();
    }
}

// Cost Price Management
function renderCostPriceDropdown() {
    const select = document.getElementById('costpriceProduct');
    select.innerHTML = '<option value="">-- Pilih Produk --</option>';
    
    products.forEach(product => {
        const option = document.createElement('option');
        option.value = product.id;
        option.textContent = `${product.icon} ${product.name}`;
        select.appendChild(option);
    });
}

function renderCostPriceTable() {
    const tbody = document.getElementById('costpriceTable');
    tbody.innerHTML = '';
    
    products.forEach(product => {
        const costPrice = costPrices.find(cp => cp.productId === product.id);
        const costAmount = costPrice ? costPrice.costPrice : 0;
        const profit = product.price - costAmount;
        const margin = costAmount > 0 ? ((profit / product.price) * 100).toFixed(1) : 0;
        
        const row = tbody.insertRow();
        row.innerHTML = `
            <td class="icon-cell">${product.icon}</td>
            <td>${product.name}</td>
            <td>Rp ${formatPrice(costAmount)}</td>
            <td>Rp ${formatPrice(product.price)}</td>
            <td style="color: ${profit > 0 ? '#4caf50' : '#f44336'}; font-weight: 600;">Rp ${formatPrice(profit)}</td>
            <td>${margin}%</td>
            <td>
                <div class="table-actions">
                    ${costPrice ? `<button class="delete-btn" onclick="deleteCostPrice(${product.id})">Hapus</button>` : '<span style="color: #999; font-size: 11px;">-</span>'}
                </div>
            </td>
        `;
    });
}

function addCostPrice() {
    const productId = parseInt(document.getElementById('costpriceProduct').value);
    const costAmount = parseFloat(document.getElementById('costpriceAmount').value);
    
    if (!productId || !costAmount || costAmount <= 0) {
        alert('Pilih produk dan masukkan harga modal yang valid!');
        return;
    }
    
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (costAmount > product.price) {
        alert('Harga modal tidak boleh lebih dari harga jual!');
        return;
    }
    
    // Check if already exists
    const existingIndex = costPrices.findIndex(cp => cp.productId === productId);
    
    if (existingIndex > -1) {
        costPrices[existingIndex].costPrice = costAmount;
    } else {
        costPrices.push({
            productId,
            costPrice: costAmount
        });
    }
    
    saveToStorage();
    renderCostPriceTable();
    updateCostPriceSummary();
    
    // Clear form
    document.getElementById('costpriceProduct').value = '';
    document.getElementById('costpriceAmount').value = '';
    
    alert('Harga modal berhasil disimpan!');
}

function deleteCostPrice(productId) {
    if (confirm('Hapus harga modal produk ini?')) {
        costPrices = costPrices.filter(cp => cp.productId !== productId);
        saveToStorage();
        renderCostPriceTable();
        updateCostPriceSummary();
    }
}

function updateCostPriceSummary() {
    const productsWithCost = costPrices.length;
    const totalCost = costPrices.reduce((sum, cp) => sum + cp.costPrice, 0);
    
    let totalProfit = 0;
    let avgMargin = 0;
    
    if (productsWithCost > 0) {
        costPrices.forEach(cp => {
            const product = products.find(p => p.id === cp.productId);
            if (product) {
                totalProfit += (product.price - cp.costPrice);
            }
        });
        avgMargin = (totalProfit / (totalCost || 1)) * 100;
    }
    
    document.getElementById('totalProductsCost').textContent = productsWithCost;
    document.getElementById('totalModalCost').textContent = `Rp ${formatPrice(totalCost)}`;
    document.getElementById('avgMarginCost').textContent = `${avgMargin.toFixed(1)}%`;
    document.getElementById('totalProfitPerUnit').textContent = `Rp ${formatPrice(totalProfit)}`;
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity++;
        } else {
            alert('Stok tidak cukup!');
            return;
        }
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            icon: product.icon,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    updateTotal();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Keranjang kosong</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.icon} ${item.name}</div>
                <div class="cart-item-qty">x${item.quantity} @ Rp ${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="qty-btn" onclick="decreaseQty(${item.id})">-</button>
                <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">🗑</button>
            </div>
        </div>
    `).join('');
}

function increaseQty(productId) {
    const item = cart.find(i => i.id === productId);
    const product = products.find(p => p.id === productId);
    
    if (item && product && item.quantity < product.stock) {
        item.quantity++;
        updateCartDisplay();
        updateTotal();
    }
}

function decreaseQty(productId) {
    const item = cart.find(i => i.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
    } else {
        removeFromCart(productId);
    }
    updateCartDisplay();
    updateTotal();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    updateTotal();
}

function clearCart() {
    if (confirm('Batalkan transaksi ini?')) {
        cart = [];
        document.getElementById('paymentAmount').value = '';
        updateCartDisplay();
        updateTotal();
    }
}

// Calculations
function updateTotal() {
    const subtotal = calculateSubtotal();
    const discountPercent = parseFloat(document.getElementById('discountPercent').value) || 0;
    const discountValue = (subtotal * discountPercent) / 100;
    const total = subtotal - discountValue;
    
    document.getElementById('subtotal').textContent = `Rp ${formatPrice(subtotal)}`;
    document.getElementById('discountValue').textContent = `Rp ${formatPrice(discountValue)}`;
    document.getElementById('total').textContent = `Rp ${formatPrice(total)}`;
    
    updateChange();
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function updateChange() {
    const total = calculateTotal();
    const payment = parseFloat(document.getElementById('paymentAmount').value) || 0;
    const change = payment - total;
    
    const changeDisplay = document.getElementById('changeDisplay');
    if (payment === 0) {
        changeDisplay.textContent = 'Kembalian: Rp 0';
        changeDisplay.style.background = '#ccc';
    } else if (change < 0) {
        changeDisplay.textContent = `Kurang: Rp ${formatPrice(Math.abs(change))}`;
        changeDisplay.style.background = '#ff9800';
    } else {
        changeDisplay.textContent = `Kembalian: Rp ${formatPrice(change)}`;
        changeDisplay.style.background = '#4caf50';
    }
}

function calculateTotal() {
    const subtotal = calculateSubtotal();
    const discountPercent = parseFloat(document.getElementById('discountPercent').value) || 0;
    const discountValue = (subtotal * discountPercent) / 100;
    return subtotal - discountValue;
}

// Receipt & Printing
function printReceipt() {
    if (cart.length === 0) {
        alert('Keranjang kosong!');
        return;
    }
    
    const payment = parseFloat(document.getElementById('paymentAmount').value);
    const total = calculateTotal();
    
    if (payment < total) {
        alert('Pembayaran tidak cukup!');
        return;
    }
    
    // Create receipt
    const timestamp = new Date();
    const transaction = {
        id: transactions.length + 1,
        time: timestamp.toLocaleString('id-ID'),
        items: [...cart],
        subtotal: calculateSubtotal(),
        discount: (calculateSubtotal() * parseFloat(document.getElementById('discountPercent').value || 0)) / 100,
        total: total,
        payment: payment,
        change: payment - total
    };
    
    transactions.push(transaction);
    totalRevenue += total;
    saveToStorage();
    updateReports();
    
    // Update product stock
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            product.stock -= item.quantity;
        }
    });
    saveToStorage();
    renderProducts();
    renderProductsTable();
    
    // Show receipt modal
    showReceiptModal(transaction);
}

function showReceiptModal(transaction) {
    const receiptContent = document.getElementById('receiptContent');
    
    const itemsHtml = transaction.items.map(item => `
        <div class="receipt-item">
            <div>
                <div class="receipt-item-name">${item.icon} ${item.name}</div>
                <div class="receipt-item-qty">x${item.quantity} @ Rp ${formatPrice(item.price)}</div>
            </div>
            <div>Rp ${formatPrice(item.price * item.quantity)}</div>
        </div>
    `).join('');
    
    receiptContent.innerHTML = `
        <div class="receipt-header">
            <div class="receipt-title">🍩 Ney Ney Donuts & Coffee ☕</div>
            <div class="receipt-subtitle">Struk Pembelian</div>
            <div class="receipt-subtitle">${transaction.time}</div>
        </div>
        
        <div class="receipt-items">
            ${itemsHtml}
        </div>
        
        <div class="receipt-footer">
            <div class="receipt-row">
                <span>Subtotal:</span>
                <span>Rp ${formatPrice(transaction.subtotal)}</span>
            </div>
            ${transaction.discount > 0 ? `
                <div class="receipt-row">
                    <span>Diskon:</span>
                    <span>-Rp ${formatPrice(transaction.discount)}</span>
                </div>
            ` : ''}
            <div class="receipt-row total">
                <span>TOTAL:</span>
                <span>Rp ${formatPrice(transaction.total)}</span>
            </div>
            <div class="receipt-row">
                <span>Pembayaran:</span>
                <span>Rp ${formatPrice(transaction.payment)}</span>
            </div>
            <div class="receipt-row" style="color: #4caf50; font-weight: 700;">
                <span>Kembalian:</span>
                <span>Rp ${formatPrice(transaction.change)}</span>
            </div>
        </div>
        
        <div style="margin-top: 15px; font-size: 11px; color: #999;">
            Terima kasih telah berbelanja! 😊
        </div>
    `;
    
    document.getElementById('receiptModal').classList.add('show');
    
    // Clear cart and form
    cart = [];
    document.getElementById('discountPercent').value = '0';
    document.getElementById('paymentAmount').value = '';
    updateCartDisplay();
    updateTotal();
}

function closeReceiptModal() {
    document.getElementById('receiptModal').classList.remove('show');
}

function printReceiptDirect() {
    window.print();
}

function downloadReceiptPDF() {
    alert('Fitur download PDF sedang dalam pengembangan!');
    // TODO: Integrate PDF generation library
}

// Modal Management
function setInitialModal() {
    const amount = parseFloat(document.getElementById('initialModal').value);
    
    if (!amount || amount <= 0) {
        alert('Masukkan jumlah modal yang valid!');
        return;
    }
    
    initialModal = amount;
    saveToStorage();
    updateDisplay();
    alert(`Modal berhasil disimpan: Rp ${formatPrice(amount)}`);
    document.getElementById('initialModal').value = '';
}

function updateDisplay() {
    const totalCash = initialModal + totalRevenue;
    const profit = totalRevenue;
    
    document.getElementById('displayInitialModal').textContent = `Rp ${formatPrice(initialModal)}`;
    document.getElementById('displayTotalSales').textContent = `Rp ${formatPrice(totalRevenue)}`;
    document.getElementById('displayProfit').textContent = `Rp ${formatPrice(profit)}`;
    document.getElementById('displayTotalCash').textContent = `Rp ${formatPrice(totalCash)}`;
}

// Reports
function updateReports() {
    const totalItems = transactions.reduce((sum, t) => sum + t.items.reduce((s, i) => s + i.quantity, 0), 0);
    const totalDiscount = transactions.reduce((sum, t) => sum + t.discount, 0);
    
    document.getElementById('totalTransactions').textContent = transactions.length;
    document.getElementById('reportTotalSales').textContent = `Rp ${formatPrice(totalRevenue)}`;
    document.getElementById('totalDiscount').textContent = `Rp ${formatPrice(totalDiscount)}`;
    document.getElementById('totalItemsSold').textContent = totalItems;
    
    // Render transaction history
    const tbody = document.getElementById('transactionHistory');
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="empty-message">Belum ada transaksi</td></tr>';
    } else {
        tbody.innerHTML = transactions.map((t, i) => `
            <tr>
                <td>${i + 1}</td>
                <td>${t.time}</td>
                <td>${t.items.length} item(s)</td>
                <td>${t.discount > 0 ? `Rp ${formatPrice(t.discount)}` : '-'}</td>
                <td style="font-weight: 600;">Rp ${formatPrice(t.total)}</td>
            </tr>
        `).join('');
    }
}

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID').format(Math.round(price));
}

// Storage
function saveToStorage() {
    localStorage.setItem('neyney_products', JSON.stringify(products));
    localStorage.setItem('neyney_costprices', JSON.stringify(costPrices));
    localStorage.setItem('neyney_transactions', JSON.stringify(transactions));
    localStorage.setItem('neyney_initialModal', initialModal);
    localStorage.setItem('neyney_totalRevenue', totalRevenue);
}

function loadFromStorage() {
    const savedProducts = localStorage.getItem('neyney_products');
    const savedCostPrices = localStorage.getItem('neyney_costprices');
    const savedTransactions = localStorage.getItem('neyney_transactions');
    const savedModal = localStorage.getItem('neyney_initialModal');
    const savedRevenue = localStorage.getItem('neyney_totalRevenue');
    
    if (savedProducts) products = JSON.parse(savedProducts);
    if (savedCostPrices) costPrices = JSON.parse(savedCostPrices);
    if (savedTransactions) transactions = JSON.parse(savedTransactions);
    if (savedModal) initialModal = parseFloat(savedModal);
    if (savedRevenue) totalRevenue = parseFloat(savedRevenue);
    
    updateReports();
    updateDisplay();
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    const modal = document.getElementById('receiptModal');
    if (e.target === modal) {
        closeReceiptModal();
    }
});