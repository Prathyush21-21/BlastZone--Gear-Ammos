
// =======================
// MOCK BACKEND (localStorage)
// =======================

// =======================
// DATA
// =======================

// Config
const API_BASE_URL = window.location.port === '3000' ? '' : 'http://localhost:3000';

// Check if user is opening file directly
if (window.location.protocol === 'file:') {
  alert("⚠️ usage Warning ⚠️\n\nYou are opening this file directly.\nFeatures like Products and Checkout require the Backend Server.\n\nPlease go to: http://localhost:3000");
}

// Hardcoded data so products ALWAYS show
let PRODUCTS = [
  {
    id: "x500",
    name: "Elite Strike X-500",
    price: 79.99,
    img: "images/elitestrike.jpeg"
  },
  {
    id: "pro",
    name: "Tactical Blaster Pro",
    price: 49.99,
    img: "images/tacticalpro.jpeg"
  },
  {
    id: "ammo1",
    name: "Foam Dart Pack (50)",
    price: 19.99,
    img: "images/dart 50.jpeg"
  },
  {
    id: "ammo2",
    name: "Mega Dart Pack (100)",
    price: 29.99,
    img: "images/dart 100.jpeg"
  },
  {
    id: "pistol",
    name: "Rapid Fire Pistol",
    price: 34.99,
    img: "images/rapidfirepistol.jpeg"
  },
  {
    id: "bundle",
    name: "Ultimate Arsenal Bundle",
    price: 129.99,
    img: "images/bundle.jpeg"
  }
];

// We still try to fetch from server to get latest updates, but we render immediately
async function fetchProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  // Render immediately with hardcoded data
  renderProducts();

  try {
    const res = await fetch(`${API_BASE_URL}/api/products`);
    if (res.ok) {
      PRODUCTS = await res.json();
      renderProducts(); // Re-render if server has updates
    }
  } catch (err) {
    console.log("Using local product data");
  }
}


let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =======================
// DOM REFERENCES
// =======================
const productGrid = document.getElementById("productGrid");
const cartBox = document.getElementById("cart");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

// =======================
// RENDER PRODUCTS
// =======================
// =======================
// RENDER PRODUCTS (Main Page)
// =======================
function renderProducts() {
  if (!productGrid) return; // Guard clause if not on main page

  productGrid.innerHTML = "";
  PRODUCTS.forEach(p => {
    productGrid.innerHTML += `
      <div class="card">
        <!-- Image is now clickable and opens new window -->
        <a href="product.html?id=${p.id}" target="_blank">
            <img src="${p.img}" style="cursor: pointer;">
        </a>
        <h4>${p.name}</h4>
        <p class="price">$${p.price}</p>
        <div class="card-actions-row" style="display: flex; gap: 10px;">
             <button class="pill" onclick="addToCart('${p.id}')">Add</button>
        </div>
      </div>
    `;
  });
}

// =======================
// PRODUCT DETAILS PAGE
// =======================
async function fetchProductDetails(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/products/${id}`);
    if (!res.ok) throw new Error('Product not found');

    const product = await res.json();

    // Update DOM elements
    document.getElementById('loading').style.display = 'none';
    document.getElementById('productDetail').style.display = 'grid'; // or 'flex' based on css

    document.getElementById('pImg').src = product.img;
    document.getElementById('pName').textContent = product.name;
    document.getElementById('pPrice').textContent = "$" + product.price;

    // Setup Add to Cart button
    const addBtn = document.getElementById('addToCartBtn');
    addBtn.onclick = () => {
      // We can reuse the existing addToCart logic but we need to push to cart manually 
      // since 'PRODUCTS' array might be empty on this page if we didn't fetch all.
      // But actually, let's just use the product object we just fetched.
      cart.push(product);
      saveCart();
      alert("Added " + product.name + " to cart!");
    };

  } catch (err) {
    console.error(err);
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error').style.display = 'block';
  }
}

// =======================
// CART FUNCTIONS
// =======================
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) {
    cart.push(product);
    saveCart();
    alert("Added to cart");
  }
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  if (!cartList) return; // Guard clause

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    cartList.innerHTML += `<div>${item.name} - $${item.price}</div>`;
    total += item.price;
  });

  if (cartTotal) cartTotal.textContent = "$" + total.toFixed(2);
  if (cartCount) cartCount.textContent = cart.length;
}

// =======================
// BUTTON EVENTS
// =======================
const openCartBtn = document.getElementById("openCart");
if (openCartBtn) {
  openCartBtn.onclick = () => {
    cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
  };
}

const clearCartBtn = document.getElementById("clearCartBtn");
if (clearCartBtn) {
  clearCartBtn.onclick = () => {
    cart = [];
    saveCart();
  };
}

const checkoutModal = document.getElementById("checkoutModal");
const checkoutForm = document.getElementById("checkoutForm");

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.onclick = () => {
    if (cart.length === 0) return alert("Cart is empty");
    checkoutModal.style.display = "flex";
  };
}

const closeCheckout = document.getElementById("closeCheckout");
if (closeCheckout) {
  closeCheckout.onclick = () => {
    checkoutModal.style.display = "none";
  };
}

const cancelCheckout = document.getElementById("cancelCheckout");
if (cancelCheckout) {
  cancelCheckout.onclick = () => {
    checkoutModal.style.display = "none";
  };
}

if (checkoutForm) {
  checkoutForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const customer = {
      name: document.getElementById("chkName").value,
      email: document.getElementById("chkEmail").value,
      address: document.getElementById("chkAddress").value
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cart, customer })
      });

      console.log("Fetch Status:", res.status);

      if (res.status !== 200) {
        throw new Error(`Server Error (Status: ${res.status}). See console.`);
      }

      const text = await res.text();
      // ... parse JSON ...
      console.log("Server Response:", text); // Debug log

      let result;
      try {
        result = JSON.parse(text);
      } catch (e) {
        throw new Error("Server returned invalid JSON: " + text.substring(0, 100)); // Show preview of bad response
      }

      if (result.success) {
        // Clear cart
        cart = [];
        saveCart();
        checkoutModal.style.display = "none";
        checkoutForm.reset();

        // Redirect to Thank You page
        window.location.href = 'thankyou.html';
      } else {
        alert("Checkout failed: " + result.message);
      }
    } catch (err) {
      console.error(err);
      alert("Error processing checkout:\n" + err.message);
    }
  });
}

const shopNowBtn = document.getElementById("shopNow");
if (shopNowBtn) {
  shopNowBtn.onclick = () => {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  };
}

const contactSalesBtn = document.getElementById("contactSales");
if (contactSalesBtn) {
  contactSalesBtn.onclick = () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  };
}

const subscribeBtn = document.getElementById("subscribe");
if (subscribeBtn) {
  subscribeBtn.onclick = () => {
    const email = document.getElementById("email").value;
    if (!email) return alert("Enter email");
    alert("Subscribed: " + email);
    document.getElementById("email").value = "";
  };
}

// =======================
// CONTACT FORM
// =======================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully");
    e.target.reset();
  });
}

// =======================
// INIT
// =======================
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Only fetch products if we are on the main page (i.e., productGrid exists)
if (productGrid) {
  fetchProducts();
}

updateCartUI();
