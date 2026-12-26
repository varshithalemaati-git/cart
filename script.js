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

    products.forEach(p => {
      const issues = check(p, counts);
      const card = document.createElement("article");
      card.className = issues.length ? "card invalid" : "card";
      addText(card, "h2", p.name || "(name missing)");
      addText(card, "p", "ID: " + (p.product_id || "(missing)"));
      addText(card, "p", "Category: " + (p.category || "(missing)"));
      addText(card, "p", "Price: " + (p.price || "(missing)"));
      addText(card, "p", "Stock: " + (p.stock === "0" ? "Out of stock" : p.stock || "(missing)"));
      issues.forEach(i => addText(card, "p", i, "warning"));
      grid.appendChild(card);
    });
    status.textContent = products.length + " products shown";
  })
  .catch(err => status.textContent = "Error: " + err.message);