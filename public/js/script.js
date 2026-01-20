

let PRODUCTS = [
  {
    id: "x500",
    name: "Elite Strike X-500",
    price: 63.99,

    img: "images/elitestrike.jpeg"
  },
  {
    id: "pro",
    name: "Tactical Blaster Pro",
    price: 39.99,

    img: "images/tacticalpro.jpeg"
  },
  {
    id: "ammo1",
    name: "Foam Dart Pack (50)",
    price: 15.99,

    img: "images/dart 50.jpeg"
  },
  {
    id: "ammo2",
    name: "Mega Dart Pack (100)",
    price: 23.99,

    img: "images/dart 100.jpeg"
  },
  {
    id: "pistol",
    name: "Rapid Fire Pistol",
    price: 27.99,

    img: "images/rapidfirepistol.jpeg"
  },
  {
    id: "bundle",
    name: "Ultimate Arsenal Bundle",
    price: 99,

    img: "images/bundle.jpeg"
  }
];


async function fetchProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;


  renderProducts();
}


let cart = JSON.parse(localStorage.getItem("cart")) || [];


const productGrid = document.getElementById("productGrid");
const cartBox = document.getElementById("cart");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");


function renderProducts() {
  if (!productGrid) return;

  productGrid.innerHTML = "";
  PRODUCTS.forEach(p => {
    const priceDisplay = `$${p.price}`;

    productGrid.innerHTML += `
      <div class="card">
        <!-- Image is now clickable and opens new window -->
        <a href="product.html?id=${p.id}" target="_blank">
            <img src="${p.img}" style="cursor: pointer;">
        </a>
        <h4>${p.name}</h4>
        <p class="price">${priceDisplay}</p>
        <div class="card-actions-row" style="display: flex; gap: 10px;">
             <button class="pill" onclick="addToCart('${p.id}')">Add</button>
        </div>
      </div>
    `;
  });
}


function fetchProductDetails(id) {
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    document.getElementById('loading').style.display = 'none';
    document.getElementById('error').style.display = 'block';
    return;
  }


  document.getElementById('loading').style.display = 'none';
  document.getElementById('productDetail').style.display = 'grid';

  document.getElementById('pImg').src = product.img;
  document.getElementById('pName').textContent = product.name;
  document.getElementById('pPrice').textContent = "$" + product.price;


  const addBtn = document.getElementById('addToCartBtn');
  addBtn.onclick = () => {
    cart.push(product);
    saveCart();
    alert("Added " + product.name + " to cart!");
  };
}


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
  if (!cartList) return;

  cartList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    cartList.innerHTML += `<div>${item.name} - $${item.price}</div>`;
    total += item.price;
  });

  if (cartTotal) cartTotal.textContent = "$" + total.toFixed(2);
  if (cartCount) cartCount.textContent = cart.length;
}


const openCartBtn = document.getElementById("openCart");
if (openCartBtn) {
  openCartBtn.onclick = () => {
    cartBox.style.display = "";
    cartBox.classList.add("open");
  };
}

const closeCartBtn = document.getElementById("closeCart");
if (closeCartBtn) {
  closeCartBtn.onclick = () => {
    cartBox.classList.remove("open");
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
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(checkoutForm);
    const customer = {
      name: formData.get("name"),
      email: formData.get("email"),
      address: formData.get("address")
    };

    // Calculate details
    let total = 0;
    cart.forEach(c => total += c.price);

    const order = {
      id: "ORD-" + Math.floor(Math.random() * 100000),
      date: new Date().toLocaleDateString(),
      customer: customer,
      items: cart,
      total: total.toFixed(2)
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));


    cart = [];
    saveCart();
    checkoutModal.style.display = "none";
    checkoutForm.reset();
    window.location.href = "thankyou.html";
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


const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Message sent successfully");
    e.target.reset();
  });
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


if (productGrid) {
  fetchProducts();
}

updateCartUI();
