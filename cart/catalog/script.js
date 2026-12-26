const file = new URLSearchParams(location.search).get("file") || "practice-data.csv";
const status = document.getElementById("status");
const grid = document.getElementById("grid");

function parseCSV(text) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  const keys = header.split(",");
  return rows.filter(r => r.trim()).map(r => {
    const values = r.split(",");
    return Object.fromEntries(keys.map((k, i) => [k, (values[i] || "").trim()]));
  });
}

function check(p, counts) {
  const issues = [];
  for (const k of ["product_id", "name", "category", "price", "stock"])
    if (!p[k]) issues.push("Missing " + k);
  if (p.price && !(Number(p.price) >= 0)) issues.push("Invalid price");
  if (p.stock && !(Number.isInteger(Number(p.stock)) && Number(p.stock) >= 0))
    issues.push("Invalid stock");
  if (counts[p.product_id] > 1) issues.push("Duplicate ID");
  return issues;
}

function addText(parent, tag, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  parent.appendChild(el);
}

fetch(file)
  .then(res => {
    if (!res.ok) throw new Error("File not found");
    return res.text();
  })
  .then(text => {
    const products = parseCSV(text);
    if (!products.length) { status.textContent = "No products found."; return; }

    const counts = {};
    products.forEach(p => counts[p.product_id] = (counts[p.product_id] || 0) + 1);

    products.forEach((p, row) => {
      const issues = check(p, counts);
      const card = document.createElement("article");
      card.className = issues.length ? "card invalid" : "card";
      addText(card, "h2", p.name || "(name missing)");
      addText(card, "p", "ID: " + (p.product_id || "(missing)"));
      addText(card, "p", "Category: " + (p.category || "(missing)"));
      addText(card, "p", "Price: " + (p.price || "(missing)"));
      addText(card, "p", "Stock: " + (p.stock === "0" ? "Out of stock" : p.stock || "(missing)"));
      issues.forEach(i => addText(card, "p", i, "warning"));
      const button = addButton(card, "Add to cart", () => addToCart(row, p));
if (issues.some(i => i !== "Duplicate ID")) {
  button.disabled = true;
  button.textContent = "Unavailable";
} else if (Number(p.stock) === 0) {
  button.disabled = true;
  button.textContent = "Out of stock";
}
      grid.appendChild(card);
    });
    status.textContent = products.length + " products shown";
  })
  .catch(err => status.textContent = "Error: " + err.message);

const cart = new Map(); // row number -> { product, qty }
const message = document.getElementById("message");

function addToCart(row, product) {
  const qty = cart.has(row) ? cart.get(row).qty : 0;
  if (qty >= Number(product.stock)) {
    message.textContent = "Only " + product.stock + " in stock";
    return;
  }
  cart.set(row, { product, qty: qty + 1 });
  message.textContent = "";
  showCart();
}

function decrease(row) {
  const item = cart.get(row);
  item.qty--;
  if (item.qty === 0) cart.delete(row);
  message.textContent = "";
  showCart();
}

function addButton(parent, text, action) {
  const button = document.createElement("button");
  button.textContent = text;
  button.addEventListener("click", action);
  parent.appendChild(button);
  return button;
}

function showCart() {
  const list = document.getElementById("cart-items");
  list.textContent = "";
  let subtotal = 0;
  cart.forEach((item, row) => {
    const p = item.product;
    subtotal += Number(p.price) * item.qty;
    const li = document.createElement("li");
    addText(li, "span", p.name + " (" + p.product_id + ", " + p.category + ") x " + item.qty + " ");
    addButton(li, "+", () => addToCart(row, p));
    addButton(li, "-", () => decrease(row));
    addButton(li, "Remove", () => { cart.delete(row); message.textContent = ""; showCart(); });
    list.appendChild(li);
  });
  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
}