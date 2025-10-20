// Sample products with category tags
const products = [
  { id: 1, name: "Socks", price: 1, stock: 5, category: "Fashion", image: "https://img.icons8.com/color/100/socks.png" },
  { id: 2, name: "Tea Pack", price: 120, stock: 10, category: "Groceries", image: "https://img.icons8.com/fluency/100/tea.png" },
  { id: 3, name: "Pen Pack", price: 40, stock: 10, category: "Stationery", image: "https://img.icons8.com/color/100/pen.png" },
  { id: 4, name: "Rice (1kg)", price: 65, stock: 3, category: "Groceries", image: "https://img.icons8.com/color/100/rice-bowl.png" },
  { id: 5, name: "Toothpaste", price: 35, stock: 8, category: "Personal Care", image: "https://img.icons8.com/color/100/toothpaste.png" },
  { id: 6, name: "Canvas Lunch Bag", price: 250, stock: 7, category: "Bags", image: "https://img.icons8.com/color/100/lunch-box.png" },
  { id: 7, name: "Solar Lamps", price: 750, stock: 4, category: "Electronics", image: "https://img.icons8.com/color/100/solar-panel.png" },
  { id: 8, name: "Jewelry", price: 500, stock: 6, category: "Accessories", image: "https://img.icons8.com/color/100/necklace.png" },
  { id: 9, name: "Baked Goods", price: 150, stock: 12, category: "Groceries", image: "https://img.icons8.com/color/100/cake.png" },
  { id: 10, name: "Candles", price: 80, stock: 9, category: "Home Decor", image: "https://img.icons8.com/color/100/candle.png" }
];

// Filter products by category
function filterProducts(category) {
  if (category === 'all') {
    renderProducts(products); // Show all products
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}


// Cart system
const cart = {};

function loadCartFromLocalStorage() {
  const saved = JSON.parse(localStorage.getItem('cart')) || {};
  Object.values(saved).forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) product.stock -= item.qty;
  });
  Object.assign(cart, saved);
}

function saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Toast system
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.getElementById('toast-container').appendChild(toast);
  setTimeout(() => toast.style.opacity = "0", 2000);
  setTimeout(() => toast.remove(), 2600);
}

// Render product cards
function renderProducts(list = products) {
  const container = document.getElementById('products');
  container.innerHTML = '';
  list.forEach(product => {
    const out = product.stock === 0;
    const card = document.createElement('div');
    card.className = 'product';
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})" ${out ? 'disabled style="background:#888;cursor:not-allowed;"' : ''}>
        ${out ? 'Out of Stock' : 'Add to Cart'}
      </button>
    `;
    container.appendChild(card);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product || product.stock === 0) return showToast(`${product.name} is out of stock!`, 'error');

  cart[id] ? cart[id].qty++ : cart[id] = { ...product, qty: 1 };
  product.stock--;
  saveCartToLocalStorage();
  renderProducts();
  renderCart();
  updateCartCount();
  showToast(`${product.name} added to cart.`);
}

// Remove from cart
function removeFromCart(id) {
  if (!cart[id]) return;
  const product = products.find(p => p.id === id);
  product.stock++;
  if (cart[id].qty > 1) cart[id].qty--;
  else delete cart[id];
  saveCartToLocalStorage();
  renderProducts();
  renderCart();
  updateCartCount();
}

// Render cart
function renderCart() {
  const items = document.getElementById('cart-items');
  const totalDiv = document.getElementById('cart-total');
  items.innerHTML = '';
  let total = 0;
  Object.values(cart).forEach(item => {
    total += item.qty * item.price;
    items.innerHTML += `
      <div class="cart-item">
        ${item.name} x ${item.qty}
        <span>₹${item.qty * item.price}</span>
        <button onclick="removeFromCart(${item.id})" style="background:#d32f2f;margin-left:10px;">X</button>
      </div>`;
  });
  totalDiv.textContent = 'Total: ₹' + total;
}

// Cart count
function updateCartCount() {
  const count = Object.values(cart).reduce((s, item) => s + item.qty, 0);
  document.getElementById('cart-count').textContent = count;
}

// Mobile scrolling
function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

function enableSmoothScrolling(enable) {
  const container = document.querySelector('.category-scroll');
  container.style.webkitOverflowScrolling = enable ? 'touch' : 'auto';
  container.style.scrollBehavior = enable ? 'smooth' : 'auto';
}

// Search feature
document.getElementById('search-form').addEventListener('submit', e => {
  e.preventDefault();
  const query = document.getElementById('search-box').value.toLowerCase();
  const results = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(results);
});

// Initialize
loadCartFromLocalStorage();
renderProducts();
renderCart();
updateCartCount();
enableSmoothScrolling(isTouchDevice());






document.getElementById('search-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const query = document.getElementById('search-box').value.trim().toLowerCase();
  if (!query) {
    renderProducts(products); // show all if query empty
    return;
  }
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(query) || (product.category && product.category.toLowerCase().includes(query))
  );
  if (filteredProducts.length === 0) {
    showToast('No products found.', 'error');
  }
  renderProducts(filteredProducts);
});
