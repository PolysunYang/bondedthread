/* PolySun Bonded Thread — shared header/footer, product listing & detail */
/* Product data is loaded from products-data.js (PRODUCTS) */

const CATEGORIES = ["All", "Polyester & Bonded Thread", "Nylon & Bonded Thread"];

function groupOf(p) {
  return p.category;
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

function photoHTML(p) {
  const id = p.img || "240";
  return `<img src="images/${id}.jpg" alt="${esc(p.name)}" loading="lazy" onerror="this.onerror=null;this.src='https://www.polysunthread.com/pic/big/${id}_0.jpg'">`;
}

/* Build the Products nav dropdown, grouped by count series */
function productsDropdownHTML() {
  const groups = CATEGORIES.filter(c => c !== "All").map(cat => {
    const items = PRODUCTS.filter(p => groupOf(p) === cat);
    if (!items.length) return "";
    const links = items.map(p =>
      `<a href="product.html?id=${p.id}">${esc(p.name)}</a>`).join("");
    return `<div class="dropdown-group">
      <div class="dropdown-group-title">${esc(cat)} <span>(${items.length})</span></div>
      <div class="dropdown-links">${links}</div>
    </div>`;
  }).join("");
  return `<div class="nav-dropdown">
    <div class="dropdown-head">
      <a href="products.html" class="dropdown-all">All Bonded Thread <span>&rarr;</span></a>
      <p>Browse ${PRODUCTS.length} polyester &amp; nylon bonded thread products</p>
    </div>
    <div class="dropdown-grid">${groups}</div>
  </div>`;
}

function headerHTML(active) {
  const nav = [
    ["index.html", "Home"], ["products.html", "Products"], ["applications.html", "Applications"], ["about.html", "About Us"], ["contact.html", "Contact"]
  ];
  const links = nav.map(([href, label]) => {
    if (label === "Products") {
      return `<div class="nav-item has-dropdown">
        <a href="${href}" class="${active === label ? 'active' : ''}">${label} <span class="caret">&#9662;</span></a>
        ${productsDropdownHTML()}
      </div>`;
    }
    return `<a href="${href}" class="${active === label ? 'active' : ''}">${label}</a>`;
  }).join("");
  return `<header class="site-header"><div class="container header-inner">
    <a href="index.html" class="brand"><img src="images/logo.jpg" alt="POLYSUN" class="brand-logo"><span class="brand-word">POLY<span>SUN</span></span><span class="brand-sub">Bonded Thread</span></a>
    <nav class="nav" id="nav">${links}<a href="contact.html" class="nav-cta">Get a quote</a></nav>
    <button class="menu-toggle" id="menuToggle" aria-label="Menu">&#9776;</button>
  </div></header>`;
}

function footerHTML() {
  return `<footer class="site-footer"><div class="container">
    <div class="footer-grid">
      <div><h5>PolySun Bonded Thread</h5><p>JIANGYIN POLYSUN CO., LTD — manufacturer of bonded nylon and polyester sewing thread for leather, footwear, bags, upholstery, automotive and outdoor gear. Ready stock, OEM/ODM and fast worldwide delivery.</p></div>
      <div><h5>Explore</h5><a href="index.html">Home</a><a href="products.html">Products</a><a href="applications.html">Applications</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div>
      <div><h5>Product Series</h5><a href="products.html?cat=Polyester &amp; Bonded Thread">Polyester &amp; Bonded Thread</a><a href="products.html?cat=Nylon &amp; Bonded Thread">Nylon &amp; Bonded Thread</a><a href="products.html">All 33 Products</a></div>
      <div><h5>Contact</h5><a href="mailto:yang@polysunthread.com">yang@polysunthread.com</a><a href="tel:+8613812593955">+86-13812593955</a><p>Jiangyin Wanda Plaza, No.317 West Renmin Rd, Jiangyin, Jiangsu, China</p></div>
    </div>
    <div class="footer-bottom">&copy; ${new Date().getFullYear()} JIANGYIN POLYSUN CO., LTD. All rights reserved.</div>
  </div></footer>`;
}

function initShell(active) {
  document.body.insertAdjacentHTML("afterbegin", headerHTML(active));
  document.body.insertAdjacentHTML("beforeend", footerHTML());
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  if (toggle) toggle.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll(".has-dropdown > a").forEach(a => {
    a.addEventListener("click", e => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        a.parentElement.classList.toggle("dropdown-open");
      }
    });
  });
}

function filteredProducts(filter, q) {
  const term = (q || "").trim().toLowerCase();
  return PRODUCTS.filter(p => {
    if (filter !== "All" && groupOf(p) !== filter) return false;
    if (!term) return true;
    return (p.name + " " + p.specs + " " + p.desc + " " + (p.apps || []).join(" ")).toLowerCase().includes(term);
  });
}

function renderProductGrid(targetId, filter = "All", q = "", limit = 0) {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  const all = filteredProducts(filter, q);
  const list = limit > 0 ? all.slice(0, limit) : all;
  if (!list.length) {
    grid.innerHTML = `<p class="empty">No products match your search. Try another keyword or <a href="products.html">view all products</a>.</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb">${photoHTML(p)}</div>
      <div class="card-body">
        <span class="tag">${esc(p.category)}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="specs">${esc(p.specs)}</div>
        <a class="more" href="product.html?id=${p.id}">View details &rarr;</a>
      </div>
    </article>`).join("");
}

function initFilters() {
  const bar = document.getElementById("filters");
  if (!bar) return;
  const params = new URLSearchParams(location.search);
  const initial = params.get("cat");
  let startCat = CATEGORIES.includes(initial) ? initial : "All";
  const search = document.getElementById("searchInput");
  let q = params.get("q") || "";
  if (search) search.value = q;
  bar.innerHTML = CATEGORIES.map(c => {
    const count = c === "All" ? PRODUCTS.length : PRODUCTS.filter(p => groupOf(p) === c).length;
    return `<button class="filter ${c === startCat ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)} <span class="cnt">${count}</span></button>`;
  }).join("");
  renderProductGrid("productGrid", startCat, q);
  bar.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    bar.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    startCat = btn.dataset.cat;
    renderProductGrid("productGrid", startCat, q);
  });
  if (search) {
    search.addEventListener("input", () => {
      q = search.value;
      renderProductGrid("productGrid", startCat, q);
    });
  }
}

function renderDetail() {
  const root = document.getElementById("detailRoot");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  const rows = Object.entries(p.table || {}).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
  const apps = (p.apps || []).map(a => `<li>${esc(a)}</li>`).join("");
  const related = PRODUCTS.filter(x => x.id !== p.id && groupOf(x) === groupOf(p)).slice(0, 4);
  root.innerHTML = `
    <div class="crumb"><a href="index.html">Home</a> / <a href="products.html">Bonded Thread</a> / ${esc(p.name)}</div>
    <div class="detail">
      <div class="detail-visual">${photoHTML(p)}</div>
      <div>
        <span class="tag">${esc(p.category)}</span>
        <h1>${esc(p.name)}</h1>
        <p class="desc">${esc(p.desc)}</p>
        <h3>Technical specifications</h3>
        <table class="table">${rows}</table>
        <h3>Applications</h3>
        <ul class="bullets">${apps}</ul>
        <a class="btn btn-primary" href="contact.html?subject=${encodeURIComponent(p.name)}">Request a sample &rarr;</a>
      </div>
    </div>
    ${related.length ? `<div class="section" style="padding-top:56px"><h2>Related products</h2><div class="grid" style="margin-top:28px">${related.map(r => `
      <article class="card"><div class="thumb">${photoHTML(r)}</div><div class="card-body"><span class="tag">${esc(r.category)}</span><h3>${esc(r.name)}</h3><a class="more" href="product.html?id=${r.id}">View details &rarr;</a></div></article>`).join("")}</div></div>` : ""}`;
  if (typeof productSEO === "function") productSEO(p);
  else document.title = `${p.name} | PolySun Bonded Thread`;
}

function initContact() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const subject = new URLSearchParams(location.search).get("subject");
  if (subject) form.elements.subject.value = `Inquiry: ${subject}`;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const body = `Name: ${d.get('name')}\nCompany: ${d.get('company')}\nEmail: ${d.get('email')}\nSubject: ${d.get('subject')}\n\n${d.get('message')}`;
    location.href = `mailto:yang@polysunthread.com?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(body)}`;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const active = document.body.dataset.page || "";
  initShell(active);
  renderProductGrid("homeProductGrid", "All", "", 6);
  initFilters();
  renderDetail();
  initContact();
});
