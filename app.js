
const products = [
  { id: 1, name: "Classic Sneakers", category: "Fashion", price: 2499, icon: "👟", tone: "#e7e2d8", detail: "Everyday comfort and clean style." },
  { id: 2, name: "Canvas Backpack", category: "Fashion", price: 1499, icon: "🎒", tone: "#e0e9e3", detail: "Room for your daily essentials." },
  { id: 3, name: "Wireless Headphones", category: "Tech", price: 3299, icon: "🎧", tone: "#e2e5ef", detail: "Your music, wherever you go." },
  { id: 4, name: "Desk Lamp", category: "Home", price: 999, icon: "💡", tone: "#eee8d9", detail: "A warm glow for your workspace." },
  { id: 5, name: "Smart Watch", category: "Tech", price: 2799, icon: "⌚", tone: "#e5e8e3", detail: "A simple companion for every day." },
  { id: 6, name: "Ceramic Mug", category: "Home", price: 499, icon: "☕", tone: "#efe3dc", detail: "A little upgrade to your coffee break." }
];

let cart = [];

const money = value => "₹" + value.toLocaleString("en-IN");
const $ = id => document.getElementById(id);

function renderProducts() {
  const query = $("search").value.trim().toLowerCase();
  const category = $("category").value;
  const sort = $("sort").value;

  let visible = products.filter(product =>
    (category === "All" || product.category === category) &&
    (product.name + " " + product.detail).toLowerCase().includes(query)
  );

  // Product sorting
  if (sort === "low-high") {
    visible.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    visible.sort((a, b) => b.price - a.price);
  }

  $("products").innerHTML = visible.length
    ? visible.map(product => `
      <article class="product">
        <div class="art" style="--tone:${product.tone}">
          ${product.icon}
        </div>
        <div class="info">
          <div class="muted">${product.category}</div>
          <h3>${product.name}</h3>
          <div class="muted">${product.detail}</div>
          <div class="priceRow">
            <span class="price">${money(product.price)}</span>
            <button data-add="${product.id}">Add to cart</button>
          </div>
        </div>
      </article>
    `).join("")
    : "<p>No matching products found.</p>";
}

function renderCart() {
  $("cartCount").textContent = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  $("cartItems").innerHTML = cart.length
    ? cart.map(item => {
        const product = products.find(p => p.id === item.id);

        return `
          <div class="cartItem">
            <div>
              <b>${product.name}</b>
              <div class="muted">
                ${money(product.price)} × ${item.quantity}
              </div>
            </div>
            <div>
              <button data-minus="${product.id}">−</button>
              <button data-plus="${product.id}">+</button>
            </div>
          </div>
        `;
      }).join("")
    : "<p>Your cart is empty.</p>";

  const total = cart.reduce((sum, item) =>
    sum + products.find(p => p.id === item.id).price * item.quantity, 0
  );

  $("cartTotal").textContent = money(total);
}

function showMessage(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  setTimeout(() => {
    $("toast").classList.remove("show");
  }, 1600);
}

// Add products to cart
$("products").addEventListener("click", event => {
  const id = Number(event.target.dataset.add);
  if (!id) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }

  renderCart();
  showMessage("Added to cart!");
});

// Change cart quantities
$("cartItems").addEventListener("click", event => {
  const plus = Number(event.target.dataset.plus);
  const minus = Number(event.target.dataset.minus);
  const id = plus || minus;

  if (!id) return;

  const item = cart.find(entry => entry.id === id);
  if (!item) return;

  item.quantity += plus ? 1 : -1;
  cart = cart.filter(entry => entry.quantity > 0);

  renderCart();
});

// Search and category
$("search").addEventListener("input", renderProducts);
$("category").addEventListener("change", renderProducts);

// Sorting
$("sort").addEventListener("change", renderProducts);

// Cart buttons
$("cartButton").addEventListener("click", () =>
  $("cartPanel").classList.remove("hidden")
);

$("closeCart").addEventListener("click", () =>
  $("cartPanel").classList.add("hidden")
);

$("checkout").addEventListener("click", () =>
  showMessage("Demo checkout only — no payment taken.")
);

// Initial display
renderProducts();
renderCart();
