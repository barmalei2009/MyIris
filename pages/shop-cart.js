/**
 * FarmHillGarden Shop Cart & Wishlist System
 * Handles cart management, wishlist favorites, filtering, and sorting
 */

class ShopCart {
  constructor() {
    this.cart = this.loadCart();
    this.favorites = this.loadFavorites();
    this.allProducts = [];
    this.filteredProducts = [];
  }

  // ─── CART MANAGEMENT ───

  loadCart() {
    const saved = localStorage.getItem('fhg-cart');
    return saved ? JSON.parse(saved) : [];
  }

  saveCart() {
    localStorage.setItem('fhg-cart', JSON.stringify(this.cart));
    this.updateCartUI();
  }

  addToCart(product, quantity = 1) {
    const existing = this.cart.find(item => item.id === product.id);

    if (existing) {
      existing.qty += quantity;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: quantity
      });
    }

    this.saveCart();
    this.showCartNotification(`Added ${product.name} to cart`);
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateCartQty(productId, quantity) {
    const item = this.cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, quantity);
      this.saveCart();
    }
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getCartTotal() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  updateCartUI() {
    const badge = document.getElementById('cart-count-badge');
    const count = this.getCartCount();

    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }

    const total = document.getElementById('cart-total');
    if (total) {
      total.textContent = `$${this.getCartTotal().toFixed(2)}`;
    }

    this.renderCartItems();
  }

  renderCartItems() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = '<p style="padding: 20px; text-align: center; color: var(--text-mid); font-size: 14px;">Your cart is empty</p>';
      return;
    }

    container.innerHTML = this.cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        </div>
        <div class="cart-item-controls">
          <input type="number" min="1" value="${item.qty}"
            onchange="shopCart.updateCartQty(${item.id}, this.value)"
            class="cart-qty-input">
          <button onclick="shopCart.removeFromCart(${item.id})" class="cart-remove-btn">Remove</button>
        </div>
      </div>
    `).join('');
  }

  showCartNotification(message) {
    const existing = document.getElementById('cart-notification');
    if (existing) existing.remove();

    const notif = document.createElement('div');
    notif.id = 'cart-notification';
    notif.className = 'cart-notification';
    notif.textContent = message;
    document.body.appendChild(notif);

    setTimeout(() => notif.remove(), 3000);
  }

  // ─── WISHLIST/FAVORITES ───

  loadFavorites() {
    const saved = localStorage.getItem('fhg-favorites');
    return saved ? JSON.parse(saved) : [];
  }

  saveFavorites() {
    localStorage.setItem('fhg-favorites', JSON.stringify(this.favorites));
    this.updateFavoritesUI();
  }

  toggleFavorite(productId) {
    const index = this.favorites.indexOf(productId);
    if (index > -1) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(productId);
    }
    this.saveFavorites();
  }

  isFavorite(productId) {
    return this.favorites.includes(productId);
  }

  getFavoriteCount() {
    return this.favorites.length;
  }

  updateFavoritesUI() {
    document.querySelectorAll('.heart-btn').forEach(btn => {
      const productId = parseInt(btn.dataset.productId);
      const isFav = this.isFavorite(productId);
      btn.classList.toggle('favorited', isFav);
      btn.innerHTML = isFav ? '♥' : '♡';
    });

    const badge = document.getElementById('favorites-count-badge');
    if (badge) {
      badge.textContent = this.getFavoriteCount();
    }
  }

  // ─── FILTERING & SORTING ───

  applyFilters() {
    const filters = this.getActiveFilters();

    this.filteredProducts = this.allProducts.filter(product => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchSearch = product.name.toLowerCase().includes(searchLower) ||
          product.type.toLowerCase().includes(searchLower) ||
          product.hybridizer.toLowerCase().includes(searchLower) ||
          product.color.toLowerCase().includes(searchLower);
        if (!matchSearch) return false;
      }

      // Type filter
      if (filters.type && product.type !== filters.type) return false;

      // Color filter
      if (filters.color && product.color !== filters.color) return false;

      // Price range filter
      if (filters.priceMin !== null && product.price < filters.priceMin) return false;
      if (filters.priceMax !== null && product.price > filters.priceMax) return false;

      // Bloom time filter
      if (filters.bloomTime && product.bloomTime !== filters.bloomTime) return false;

      // Award filter
      if (filters.awardWinner && product.awards.length === 0) return false;

      // Fragrance filter
      if (filters.fragrance && product.fragrance !== filters.fragrance) return false;

      // In stock filter
      if (filters.inStockOnly && product.stock === 0) return false;

      return true;
    });

    this.applySorting();
    this.renderProducts();
  }

  getActiveFilters() {
    return {
      search: document.getElementById('search')?.value || '',
      type: document.getElementById('filterType')?.value || '',
      color: document.getElementById('filterColor')?.value || '',
      priceMin: document.getElementById('priceMin')?.value ? parseFloat(document.getElementById('priceMin').value) : null,
      priceMax: document.getElementById('priceMax')?.value ? parseFloat(document.getElementById('priceMax').value) : null,
      bloomTime: document.getElementById('filterBloomTime')?.value || '',
      awardWinner: document.getElementById('awardWinner')?.checked || false,
      fragrance: document.getElementById('filterFragrance')?.value || '',
      inStockOnly: document.getElementById('inStockOnly')?.checked || false
    };
  }

  applySorting() {
    const sortBy = document.getElementById('sortBy')?.value || 'featured';

    switch (sortBy) {
      case 'price-low':
        this.filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        this.filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        this.filteredProducts.sort((a, b) => {
          if (a.featured === b.featured) return a.name.localeCompare(b.name);
          return b.featured ? 1 : -1;
        });
        break;
    }
  }

  renderProducts() {
    const container = document.getElementById('inventory-container');
    if (!container) return;

    // Update results count
    const resultsCount = document.getElementById('results-count');
    if (resultsCount) {
      resultsCount.textContent = `${this.filteredProducts.length} of ${this.allProducts.length} iris varieties`;
    }

    if (this.filteredProducts.length === 0) {
      container.innerHTML = '<div class="no-results">No irises match your search. Try different filters!</div>';
      return;
    }

    container.innerHTML = this.filteredProducts.map(iris => `
      <div class="iris-card" data-product-id="${iris.id}">
        <div class="iris-card-header">
          <div class="iris-card-header-top">
            <h3>${iris.name}</h3>
            <button class="heart-btn" data-product-id="${iris.id}" onclick="shopCart.toggleFavorite(${iris.id}); shopCart.updateFavoritesUI(); event.stopPropagation();">
              ${this.isFavorite(iris.id) ? '♥' : '♡'}
            </button>
          </div>
          <p>${iris.type} • ${iris.height}</p>
        </div>
        <div class="iris-card-body">
          <div class="iris-info">
            <div>
              <div class="info-label">Color</div>
              <div class="info-value">${iris.color}</div>
            </div>
            <div>
              <div class="info-label">Hybridizer</div>
              <div class="info-value">${iris.hybridizer}</div>
            </div>
            <div>
              <div class="info-label">Introduced</div>
              <div class="info-value">${iris.year}</div>
            </div>
            <div>
              <div class="info-label">Fragrance</div>
              <div class="info-value">${iris.fragrance}</div>
            </div>
          </div>
          <p class="iris-desc">${iris.description.split('\n')[0]}</p>
          ${iris.awards.length > 0 ? `<div class="iris-awards"><span class="award-badge">${iris.awards[0]}</span></div>` : ''}
          <div class="iris-price">
            <span class="price">$${iris.price.toFixed(2)}</span>
            <span class="stock ${iris.stock > 5 ? 'in-stock' : iris.stock > 0 ? 'low-stock' : 'out-of-stock'}">
              ${iris.stock > 0 ? iris.stock + ' In Stock' : 'Out of Stock'}
            </span>
          </div>
          <button class="add-to-cart-btn" onclick="shopCart.addToCart({id: ${iris.id}, name: '${iris.name.replace(/'/g, "\\'")}', price: ${iris.price}});"
            ${iris.stock === 0 ? 'disabled' : ''}>
            Add to Cart
          </button>
        </div>
      </div>
    `).join('');

    this.updateFavoritesUI();
  }

  clearAllFilters() {
    document.getElementById('search').value = '';
    document.getElementById('filterType').value = '';
    document.getElementById('filterColor').value = '';
    document.getElementById('priceMin').value = '';
    document.getElementById('priceMax').value = '';
    document.getElementById('filterBloomTime').value = '';
    document.getElementById('awardWinner').checked = false;
    document.getElementById('filterFragrance').value = '';
    document.getElementById('inStockOnly').checked = false;
    document.getElementById('sortBy').value = 'featured';

    this.applyFilters();
  }

  toggleFiltersPanel() {
    const panel = document.getElementById('filters-panel');
    const backdrop = document.getElementById('filters-backdrop');

    if (panel) panel.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open');
  }

  toggleCartPanel() {
    const panel = document.getElementById('cart-panel');
    const backdrop = document.getElementById('cart-backdrop');

    if (panel) panel.classList.toggle('open');
    if (backdrop) backdrop.classList.toggle('open');
  }
}

// Global instance
const shopCart = new ShopCart();

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  // Load products
  loadInventory();

  // Set up event listeners
  document.getElementById('search')?.addEventListener('input', () => shopCart.applyFilters());
  document.getElementById('filterType')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('filterColor')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('priceMin')?.addEventListener('input', () => shopCart.applyFilters());
  document.getElementById('priceMax')?.addEventListener('input', () => shopCart.applyFilters());
  document.getElementById('filterBloomTime')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('awardWinner')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('filterFragrance')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('inStockOnly')?.addEventListener('change', () => shopCart.applyFilters());
  document.getElementById('sortBy')?.addEventListener('change', () => shopCart.applyFilters());

  document.getElementById('clearFilters')?.addEventListener('click', () => shopCart.clearAllFilters());
  document.getElementById('toggleFilters')?.addEventListener('click', () => shopCart.toggleFiltersPanel());
  document.getElementById('toggleCart')?.addEventListener('click', () => shopCart.toggleCartPanel());
  document.getElementById('filters-backdrop')?.addEventListener('click', () => shopCart.toggleFiltersPanel());
  document.getElementById('cart-backdrop')?.addEventListener('click', () => shopCart.toggleCartPanel());
});

// Load inventory function (from original code)
async function loadInventory() {
  try {
    const response = await fetch('../products.json');
    shopCart.allProducts = await response.json();
    shopCart.applyFilters();
    shopCart.updateCartUI();
  } catch (error) {
    const container = document.getElementById('inventory-container');
    if (container) {
      container.innerHTML = '<div class="no-results">Error loading inventory</div>';
    }
  }
}
