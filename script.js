// WhatsApp oficial do Pet Container Macaé (DDD 22 + número)
const WHATSAPP_NUMBER = "5522999999999";

// Catálogo de Produtos
const products = [
    {
        id: 1,
        name: "Ração Premium Cães Adultos 10kg",
        category: "racoes",
        categoryLabel: "Rações & Petiscos",
        price: 159.90,
        image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Ração Gatos Castrados Salmão 3kg",
        category: "racoes",
        categoryLabel: "Rações & Petiscos",
        price: 79.90,
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Mordedor Corda & Bola Interativa",
        category: "brinquedos",
        categoryLabel: "Brinquedos",
        price: 32.90,
        image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Arranhador Torre com Bolinha para Gatos",
        category: "brinquedos",
        categoryLabel: "Brinquedos",
        price: 115.00,
        image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Shampoo Neutro Suave Pet 500ml",
        category: "higiene",
        categoryLabel: "Higiene",
        price: 36.50,
        image: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Tapete Higiênico Super Absorvente (30 un)",
        category: "higiene",
        categoryLabel: "Higiene",
        price: 64.90,
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Peitoral & Guia Confort Ajustável",
        category: "acessorios",
        categoryLabel: "Acessórios",
        price: 54.90,
        image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Cama Pet Macia Lavável Tamanho M",
        category: "acessorios",
        categoryLabel: "Acessórios",
        price: 129.90,
        image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=500&q=80"
    }
];

let cart = [];

// Elementos do DOM
const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const cartOverlay = document.getElementById("cart-overlay");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const mobileToggle = document.getElementById("mobile-toggle");
const navMenu = document.getElementById("nav-menu");

function formatPrice(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Renderizar produtos
function renderProducts(category = "todos") {
    productsGrid.innerHTML = "";

    const filtered = category === "todos"
        ? products
        : products.filter(item => item.category === category);

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <span class="product-cat">${product.categoryLabel}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">${formatPrice(product.price)}</div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> Adicionar
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Filtros
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderProducts(btn.dataset.category);
    });
});

// Carrinho
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    openCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartCountEl.textContent = totalItems;
    cartTotalEl.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Sua sacola está vazia.</p>`;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <span>${formatPrice(item.price * item.qty)}</span>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remover">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join("");
}

function openCart() {
    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");
}

function closeCart() {
    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Finalizar pedido no WhatsApp
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Adicione pelo menos um produto à sacola!");
        return;
    }

    let message = "Olá, *Pet Container Macaé*! Gostaria de fazer o seguinte pedido pelo site:\n\n";
    cart.forEach(item => {
        message += `• ${item.qty}x ${item.name} (${formatPrice(item.price * item.qty)})\n`;
    });

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    message += `\n*Total:* ${formatPrice(total)}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

// Agendamento de serviços pelo WhatsApp
document.querySelectorAll(".agendar-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const servico = btn.dataset.servico;
        const message = `Olá, *Pet Container Macaé*! Gostaria de agendar: *${servico}*.`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
    });
});

// Menu Mobile
mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// Inicializar
renderProducts();
updateCartUI();