// Wellness Kenya - Main Application Controller
document.addEventListener("DOMContentLoaded", () => {
  // 1. INITIALIZE GLOBAL VARIABLES & UI ELEMENTS
  initNavigation();
  initCart();
  
  // Detect current page and initialize specific modules
  const path = window.location.pathname;
  const page = path.split("/").pop().toLowerCase();
  
  if (page === "index.html" || page === "") {
    initHomePage();
  } else if (page === "products.html") {
    initProductsPage();
  } else if (page === "product-detail.html") {
    initProductDetailPage();
  } else if (page === "contact.html") {
    initContactPage();
  }
});

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navClose = document.querySelector(".mobile-nav-close");
  const navOverlay = document.querySelector(".mobile-nav-overlay");
  
  if (menuToggle && navClose && navOverlay) {
    menuToggle.addEventListener("click", () => {
      navOverlay.classList.add("open");
      document.body.style.overflow = "hidden"; // Prevent background scroll
    });
    
    const closeDrawer = () => {
      navOverlay.classList.remove("open");
      document.body.style.overflow = "";
    };
    
    navClose.addEventListener("click", closeDrawer);
    // Close when overlay is clicked
    navOverlay.addEventListener("click", (e) => {
      if (e.target === navOverlay) {
        closeDrawer();
      }
    });
  }
}

/* ==========================================================================
   3. CART MANAGEMENT
   ========================================================================== */
function initCart() {
  // Read current count from localStorage
  let cartCount = parseInt(localStorage.getItem("wellness_cart_count")) || 0;
  updateCartBadge(cartCount);
}

function updateCartBadge(count) {
  const badge = document.querySelector(".cart-count");
  if (badge) {
    badge.textContent = count;
    // Hide badge if empty for cleaner design
    badge.style.display = count > 0 ? "flex" : "none";
  }
}

function addToCart(productName, quantity = 1) {
  let cartCount = parseInt(localStorage.getItem("wellness_cart_count")) || 0;
  cartCount += quantity;
  localStorage.setItem("wellness_cart_count", cartCount);
  updateCartBadge(cartCount);
  
  // Show premium success toast
  showToast(`Added ${quantity} x ${productName} to your cart!`, "success");
}

/* ==========================================================================
   4. TOAST ALERTS
   ========================================================================== */
function showToast(message, type = "success") {
  // Ensure a toast container exists in the body
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  // Define vector icon for toast
  const checkIcon = `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 6L9 17L4 12" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
  
  toast.innerHTML = `
    ${checkIcon}
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  // Micro-delay to trigger animation
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);
  
  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

/* ==========================================================================
   5. HOME PAGE ACTIONS
   ========================================================================== */
function initHomePage() {
  const featuredGrid = document.getElementById("featured-products-grid");
  if (!featuredGrid) return;
  
  // Fetch first 3 products to feature on the homepage
  const featuredProducts = window.PRODUCTS.slice(0, 3);
  
  featuredProducts.forEach(product => {
    const card = createProductCard(product);
    featuredGrid.appendChild(card);
  });
}

/* ==========================================================================
   6. PRODUCTS PAGE ACTIONS & FILTERING
   ========================================================================== */
function initProductsPage() {
  const productsGrid = document.getElementById("products-catalog-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  
  if (!productsGrid) return;
  
  // Helper: Render list of products
  const renderCatalog = (categoryFilter = "All") => {
    productsGrid.innerHTML = "";
    
    const filteredList = window.PRODUCTS.filter(product => {
      if (categoryFilter === "All") return true;
      return product.categories.includes(categoryFilter);
    });
    
    if (filteredList.length === 0) {
      productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--color-gray-medium); padding: 40px 0;">No products found in this category.</p>`;
      return;
    }
    
    filteredList.forEach(product => {
      const card = createProductCard(product);
      productsGrid.appendChild(card);
    });
  };
  
  // Initial render
  renderCatalog("All");
  
  // Hook filter buttons
  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active class from other buttons
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      const category = btn.getAttribute("data-category");
      
      // Animate grid change
      productsGrid.style.opacity = 0;
      productsGrid.style.transform = "translateY(10px)";
      productsGrid.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      
      setTimeout(() => {
        renderCatalog(category);
        productsGrid.style.opacity = 1;
        productsGrid.style.transform = "translateY(0)";
      }, 200);
    });
  });
}

// Card Builder Helper
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  
  const ratingStars = generateRatingStars(product.rating);
  const formattedPrice = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", minimumFractionDigits: 0 }).format(product.price).replace("KES", "Ksh");
  
  card.innerHTML = `
    <div class="product-image-area" style="background: ${product.imageColor}" onclick="window.location.href='product-detail.html?id=${product.id}'">
      <span class="product-card-badge">In Stock</span>
      ${product.icon}
      <div class="product-card-rating">
        <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
        <span>${product.rating}</span>
      </div>
    </div>
    <div class="product-card-content">
      <div class="product-card-category">${product.categories.join(" & ")}</div>
      <h3 class="product-card-title"><a href="product-detail.html?id=${product.id}">${product.name}</a></h3>
      <div class="product-card-price">${formattedPrice}</div>
      <p class="product-card-desc">${product.description}</p>
      <div class="product-card-actions">
        <a href="product-detail.html?id=${product.id}" class="btn btn-outline" style="padding: 10px 14px; font-size: 0.9rem;">Details</a>
        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}" style="padding: 10px 14px; font-size: 0.9rem;">Add to Cart</button>
      </div>
    </div>
  `;
  
  // Attach add to cart listener
  card.querySelector(".add-to-cart-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    addToCart(product.name, 1);
  });
  
  return card;
}

function generateRatingStars(rating) {
  let starsHtml = "";
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      starsHtml += `<svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>`;
    } else {
      starsHtml += `<svg class="star-icon" style="fill: var(--color-gray-light); color: var(--color-gray-light);" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>`;
    }
  }
  return starsHtml;
}

/* ==========================================================================
   7. DYNAMIC PRODUCT DETAIL PAGE
   ========================================================================== */
function initProductDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get("id"));
  
  const detailContainer = document.getElementById("product-detail-container");
  if (!detailContainer) return;
  
  if (!productId || isNaN(productId)) {
    renderDetailError("No product selected. Please return to the shop.");
    return;
  }
  
  // Find product in DB
  const product = window.PRODUCTS.find(p => p.id === productId);
  if (!product) {
    renderDetailError("Product not found. It may have been discontinued.");
    return;
  }
  
  // Format price
  const formattedPrice = new Intl.NumberFormat("en-KE", { style: "currency", currency: "KES", minimumFractionDigits: 0 }).format(product.price).replace("KES", "Ksh");
  
  // Construct dynamic detail structure
  detailContainer.innerHTML = `
    <a href="products.html" class="back-link">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Back to Products
    </a>
    
    <div class="product-detail-grid">
      <!-- Gallery Column -->
      <div class="detail-gallery">
        <div class="detail-image-box" style="background: ${product.imageColor}">
          ${product.icon}
        </div>
      </div>
      
      <!-- Info Column -->
      <div class="detail-info-box">
        <span class="detail-category">${product.categories.join(" • ")}</span>
        <h1 class="detail-title">${product.name}</h1>
        
        <div class="detail-meta">
          <div class="detail-rating">
            <svg class="star-icon" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z"/></svg>
            <span>${product.rating}</span>
          </div>
          <span class="detail-reviews">(${product.reviews} customer reviews)</span>
          <span class="status-badge">In Stock</span>
        </div>
        
        <div class="detail-price">${formattedPrice}</div>
        <p class="detail-desc">${product.description}</p>
        
        <!-- Buy / Cart Control -->
        <div class="detail-purchase-controls">
          <div class="quantity-picker">
            <button class="qty-btn" id="qty-minus">—</button>
            <span class="qty-val" id="qty-count">1</span>
            <button class="qty-btn" id="qty-plus">+</button>
          </div>
          <div class="detail-actions-row">
            <button class="btn btn-outline" id="detail-add-cart">Add to Cart</button>
            <button class="btn btn-primary" id="detail-buy-now">Buy Now</button>
          </div>
        </div>
        
        <!-- Accordion details (ingredients & how to use) -->
        <div class="accordion">
          <div class="accordion-item">
            <button class="accordion-header active">
              Key Health Benefits
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="accordion-content" style="max-height: 500px;">
              <div class="accordion-content-inner">
                <ul>
                  ${product.benefits.map(b => `<li>${b}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
          
          <div class="accordion-item">
            <button class="accordion-header">
              How to Use / Recommended Dosage
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="accordion-content">
              <div class="accordion-content-inner">
                <p>${product.usage}</p>
              </div>
            </div>
          </div>
          
          <div class="accordion-item">
            <button class="accordion-header">
              Ingredients & Product Details
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9L12 15L18 9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="accordion-content">
              <div class="accordion-content-inner">
                <p>${product.ingredients}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  // Attach Detail Event Listeners
  initDetailEvents(product);
}

function renderDetailError(message) {
  const container = document.getElementById("product-detail-container");
  container.innerHTML = `
    <div style="text-align: center; padding: 100px 0;">
      <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" stroke-width="2" xmlns="http://www.w3.org/2000/svg" style="margin: 0 auto 24px auto;">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <h2>Unable to Load Product</h2>
      <p style="color: var(--color-gray-medium); margin: 12px 0 32px 0;">${message}</p>
      <a href="products.html" class="btn btn-primary">Back to Shop</a>
    </div>
  `;
}

function initDetailEvents(product) {
  const qtyMinus = document.getElementById("qty-minus");
  const qtyPlus = document.getElementById("qty-plus");
  const qtyCount = document.getElementById("qty-count");
  const addCart = document.getElementById("detail-add-cart");
  const buyNow = document.getElementById("detail-buy-now");
  
  let quantity = 1;
  
  qtyMinus.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      qtyCount.textContent = quantity;
    }
  });
  
  qtyPlus.addEventListener("click", () => {
    quantity++;
    qtyCount.textContent = quantity;
  });
  
  addCart.addEventListener("click", () => {
    addToCart(product.name, quantity);
  });
  
  buyNow.addEventListener("click", () => {
    // Buy Now redirects to contact/checkout page with the product info filled in URL
    const encodedProduct = encodeURIComponent(product.name);
    window.location.href = `contact.html?product=${encodedProduct}&qty=${quantity}`;
  });
  
  // Accordion Logic
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach(header => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      const isActive = header.classList.contains("active");
      
      // Close other accordion items
      document.querySelectorAll(".accordion-header").forEach(h => {
        h.classList.remove("active");
        h.nextElementSibling.style.maxHeight = null;
      });
      
      if (!isActive) {
        header.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
}

/* ==========================================================================
   8. CONTACT FORM VALIDATION
   ========================================================================== */
function initContactPage() {
  const form = document.getElementById("wellness-contact-form");
  if (!form) return;
  
  // Parse order params if redirected from Buy Now
  const urlParams = new URLSearchParams(window.location.search);
  const orderProduct = urlParams.get("product");
  const orderQty = urlParams.get("qty");
  
  if (orderProduct) {
    const msgArea = document.getElementById("contact-message");
    if (msgArea) {
      msgArea.value = `Hello Wellness Kenya,\n\nI would like to order ${orderQty || 1} x ${decodeURIComponent(orderProduct)}.\nPlease contact me to finalize delivery and payment.`;
    }
  }
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Clear previous error states
    document.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));
    
    // Inputs
    const nameEl = document.getElementById("contact-name");
    const emailEl = document.getElementById("contact-email");
    const phoneEl = document.getElementById("contact-phone");
    const msgEl = document.getElementById("contact-message");
    
    let isValid = true;
    
    // 1. Validate Name
    if (nameEl.value.trim() === "") {
      showInputError(nameEl, "Full Name is required.");
      isValid = false;
    }
    
    // 2. Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailEl.value.trim() === "") {
      showInputError(emailEl, "Email Address is required.");
      isValid = false;
    } else if (!emailPattern.test(emailEl.value.trim())) {
      showInputError(emailEl, "Please enter a valid email address.");
      isValid = false;
    }
    
    // 3. Validate Phone
    // Allow formats: +254..., 07..., 01... (Kenya formats)
    const phoneVal = phoneEl.value.trim();
    const phonePattern = /^(?:\+254|0)[17]\d{8}$/; // Matches 07... or 01... or +2547... / +2541...
    if (phoneVal === "") {
      showInputError(phoneEl, "Phone Number is required.");
      isValid = false;
    } else if (!phonePattern.test(phoneVal.replace(/\s+/g, ""))) {
      showInputError(phoneEl, "Please enter a valid Kenyan phone number (e.g. 0712345678 or +254712345678).");
      isValid = false;
    }
    
    // 4. Validate Message
    if (msgEl.value.trim() === "") {
      showInputError(msgEl, "Message details cannot be empty.");
      isValid = false;
    }
    
    // If form is valid, execute success action
    if (isValid) {
      showToast("Thank you Faith Mumbi! Your message/order has been successfully submitted.", "success");
      form.reset();
    }
  });
}

function showInputError(inputEl, message) {
  const group = inputEl.closest(".form-group");
  const errorMsg = group.querySelector(".form-error-msg");
  if (errorMsg) {
    errorMsg.textContent = message;
  }
  group.classList.add("has-error");
}
