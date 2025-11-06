// Dados dos produtos
const products = [
    {
        id: 1,
        title: "Vestido Anos 50",
        category: "clothing",
        price: "€89",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Elegante vestido vintage dos anos 50 com cintura marcada e saia rodada.",
        badge: "Destaque"
    },
    {
        id: 2,
        title: "Bolsa de Couro Vintage",
        category: "accessories",
        price: "€45",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Bolsa de couro genuíno dos anos 60, perfeita para qualquer ocasião.",
        badge: "Novo"
    },
    {
        id: 3,
        title: "Colar de Pérolas",
        category: "jewelry",
        price: "€125",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Colar de pérolas naturais, peça atemporal de grande elegância.",
        badge: "Exclusivo"
    },
    {
        id: 4,
        title: "Jaqueta de Couro",
        category: "clothing",
        price: "€150",
        image: "https://images.unsplash.com/photo-1551028719-001c4b5e0b1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Jaqueta de couro vintage dos anos 70, estilo rock'n'roll.",
        badge: "Raro"
    },
    {
        id: 5,
        title: "Óculos de Sol Vintage",
        category: "accessories",
        price: "€65",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Óculos de sol clássicos com armação metálica dourada.",
        badge: "Clássico"
    },
    {
        id: 6,
        title: "Anel de Ouro",
        category: "jewelry",
        price: "€95",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Anel de ouro 18k com design vintage elegante.",
        badge: "Luxo"
    },
    {
        id: 7,
        title: "Vasos Cerâmicos",
        category: "home",
        price: "€35",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Conjunto de vasos cerâmicos artesanais dos anos 60.",
        badge: "Artesanal"
    },
    {
        id: 8,
        title: "Blusa de Seda",
        category: "clothing",
        price: "€75",
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        description: "Blusa de seda pura com estampado floral vintage.",
        badge: "Delicado"
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('productsGrid');
const contactForm = document.querySelector('.contact-form');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Product Filter Functionality
function filterProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    displayProducts(filteredProducts);
}

// Display Products Function
function displayProducts(productsToShow) {
    productsGrid.innerHTML = '';
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card Function
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card scroll-reveal';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}">
            <div class="product-badge">${product.badge}</div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="btn btn-primary btn-small" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Adicionar
                </button>
                <button class="btn btn-secondary btn-small" onclick="viewProduct(${product.id})">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </div>
        </div>
    `;
    return card;
}

// Filter Button Event Listeners
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Filter products
        const filter = btn.getAttribute('data-filter');
        filterProducts(filter);
    });
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Create notification
        showNotification(`${product.title} adicionado ao carrinho!`, 'success');
        
        // Here you would typically add to a cart state or send to backend
        console.log('Added to cart:', product);
    }
}

// View Product Function
function viewProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Create modal or navigate to product page
        showProductModal(product);
    }
}

// Show Product Modal
function showProductModal(product) {
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="closeModal()">&times;</button>
                <div class="modal-body">
                    <div class="modal-image">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="modal-info">
                        <div class="product-category">${product.category}</div>
                        <h2 class="product-title">${product.title}</h2>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">${product.price}</div>
                        <div class="product-actions">
                            <button class="btn btn-primary" onclick="addToCart(${product.id}); closeModal();">
                                <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .product-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 600px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            position: relative;
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            background: none;
            border: none;
            font-size: 2rem;
            cursor: pointer;
            color: var(--primary-color);
            z-index: 1;
        }
        
        .modal-body {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            padding: 2rem;
        }
        
        .modal-image img {
            width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 10px;
        }
        
        .modal-info {
            padding: 1rem 0;
        }
        
        @media (max-width: 768px) {
            .modal-body {
                grid-template-columns: 1fr;
                gap: 1rem;
            }
        }
    `;
    document.head.appendChild(style);
}

// Close Modal Function
function closeModal() {
    const modal = document.querySelector('.product-modal');
    if (modal) {
        modal.remove();
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 10001;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-success {
            background: #28a745;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Contact Form Handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Simulate form submission
    showNotification('Mensagem enviada com sucesso! Entraremos em contacto em breve.', 'success');
    contactForm.reset();
    
    console.log('Form submitted:', data);
});

// Scroll Reveal Animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.scroll-reveal');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('revealed');
        }
    });
}

// Header Scroll Effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(19, 42, 81, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(19, 42, 81, 0.1)';
    }
}

// Initialize App
function init() {
    // Display all products initially
    displayProducts(products);
    
    // Add scroll event listeners
    window.addEventListener('scroll', () => {
        revealOnScroll();
        handleHeaderScroll();
    });
    
    // Initial reveal check
    revealOnScroll();
    
    // Add loading animation
    document.body.classList.add('loaded');
}

// Newsletter Form Handler
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification('Obrigado por subscrever a nossa newsletter!', 'success');
            newsletterForm.querySelector('input[type="email"]').value = '';
        }
    });
}

// Collection Cards Click Handler
const collectionCards = document.querySelectorAll('.collection-card');
collectionCards.forEach(card => {
    card.addEventListener('click', () => {
        const collectionName = card.querySelector('h3').textContent;
        showNotification(`A explorar coleção: ${collectionName}`, 'info');
        
        // Filter products by collection (simplified)
        if (collectionName.includes('50')) {
            filterProducts('clothing');
        } else if (collectionName.includes('70')) {
            filterProducts('accessories');
        } else if (collectionName.includes('80')) {
            filterProducts('jewelry');
        }
    });
});

// Search Functionality (basic)
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Pesquisar produtos...';
    searchInput.className = 'search-input';
    
    const searchIcon = document.querySelector('.nav-icons .fa-search').parentElement;
    searchIcon.addEventListener('click', () => {
        searchInput.style.display = searchInput.style.display === 'block' ? 'none' : 'block';
    });
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        displayProducts(filteredProducts);
    });
    
    // Add search input styles
    const style = document.createElement('style');
    style.textContent = `
        .search-input {
            position: absolute;
            top: 100%;
            right: 0;
            width: 300px;
            padding: 10px;
            border: 2px solid var(--primary-color);
            border-radius: 25px;
            font-size: 1rem;
            display: none;
            z-index: 1000;
        }
        
        @media (max-width: 768px) {
            .search-input {
                width: 250px;
                right: -50px;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.querySelector('.nav-icons').appendChild(searchInput);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    init();
    addSearchFunctionality();
});

// Add some vintage-style loading animation
const loadingStyle = document.createElement('style');
loadingStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
    
    .vintage-frame {
        animation: vintageFloat 3s ease-in-out infinite;
    }
    
    @keyframes vintageFloat {
        0%, 100% { transform: rotate(-2deg) translateY(0px); }
        50% { transform: rotate(-1deg) translateY(-10px); }
    }
    
    .product-card {
        animation: cardSlideIn 0.6s ease-out;
    }
    
    @keyframes cardSlideIn {
        from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }
`;
document.head.appendChild(loadingStyle);
