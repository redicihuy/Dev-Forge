const config = {
    brandName: "NARAVA",
    tagline: "Simple Goods, Better Living.",
    whatsapp: "6289616752187",
    instagram: "https://instagram.com/redynsy"
};

let products = [];
const elements = {
    grid: document.querySelector("#product-grid"), message: document.querySelector("#catalog-message"),
    count: document.querySelector("#product-count"), search: document.querySelector("#search-input"),
    category: document.querySelector("#category-filter"), sort: document.querySelector("#sort-filter")
};

function formatPrice(price) { return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price); }
function createWhatsAppLink(productName = "produk NARAVA") { const message = `Halo ${config.brandName}, saya tertarik dengan produk ${productName}. Apakah produk tersebut masih tersedia?`; return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`; }
function setBrandContent() { document.title = `${config.brandName} | ${config.tagline}`; document.querySelectorAll("[data-brand]").forEach(element => element.textContent = config.brandName); document.querySelector(".footer-tagline").textContent = config.tagline; document.querySelectorAll(".whatsapp-general").forEach(link => link.href = createWhatsAppLink()); document.querySelectorAll(".instagram-link").forEach(link => link.href = config.instagram); }
function productImageFallback(image) { image.onerror = null; image.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%23D8CBB8'/%3E%3Cpath d='M290 385V230h220v155z' fill='%232F4F3E' opacity='.18'/%3E%3Cpath d='M345 385V190h110v195z' fill='%232F4F3E' opacity='.35'/%3E%3Ctext x='400' y='470' text-anchor='middle' fill='%232F4F3E' font-family='Arial' font-size='25' letter-spacing='5'%3ENARAVA%3C/text%3E%3C/svg%3E"; }
function createProductCard(product) { const article = document.createElement("article"); article.className = "product-card"; article.innerHTML = `<img class="product-image" src="${product.image}" alt="${product.name}"><div class="product-info"><span class="product-category">${product.category}</span><h3>${product.name}</h3><p>${product.description}</p><div class="product-bottom"><span class="product-price">${formatPrice(product.price)}</span><a class="button order-button" target="_blank" rel="noopener" href="${createWhatsAppLink(product.name)}">Pesan</a></div></div>`; article.querySelector("img").addEventListener("error", event => productImageFallback(event.currentTarget)); return article; }
function getFilteredProducts() { const term = elements.search.value.trim().toLowerCase(); const category = elements.category.value; const sort = elements.sort.value; let result = products.filter(product => (category === "all" || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(term)); if (sort === "price-asc") result.sort((a,b) => a.price - b.price); if (sort === "price-desc") result.sort((a,b) => b.price - a.price); if (sort === "name-asc") result.sort((a,b) => a.name.localeCompare(b.name, "id")); return result; }
function renderProducts() { const filtered = getFilteredProducts(); elements.grid.replaceChildren(); elements.message.hidden = true; elements.count.textContent = `${filtered.length} produk`; if (!filtered.length) { elements.message.textContent = "Belum ada produk yang tersedia."; elements.message.hidden = false; return; } filtered.forEach(product => elements.grid.appendChild(createProductCard(product))); }
function filterProducts() { renderProducts(); }
function sortProducts() { renderProducts(); }
async function loadProducts() { try { const response = await fetch("products.json"); if (!response.ok) throw new Error("Gagal memuat data produk"); products = await response.json(); if (!Array.isArray(products)) throw new Error("Format data tidak valid"); renderProducts(); } catch (error) { elements.grid.replaceChildren(); elements.count.textContent = ""; elements.message.textContent = "Produk belum dapat dimuat. Silakan coba lagi."; elements.message.hidden = false; } }
function setupNavigation() { const toggle = document.querySelector(".menu-toggle"); const menu = document.querySelector(".nav-links"); toggle.addEventListener("click", () => { const open = menu.classList.toggle("is-open"); toggle.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi"); }); menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => { menu.classList.remove("is-open"); toggle.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); })); window.addEventListener("scroll", () => document.querySelector(".site-header").classList.toggle("is-scrolled", window.scrollY > 5), { passive:true }); }
function setupReveal() { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } }), { threshold:.12 }); document.querySelectorAll(".reveal").forEach(item => observer.observe(item)); }
function initialize() { setBrandContent(); setupNavigation(); setupReveal(); elements.search.addEventListener("input", filterProducts); elements.category.addEventListener("change", filterProducts); elements.sort.addEventListener("change", sortProducts); loadProducts(); }
initialize();
