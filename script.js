// FashionHub E-commerce Website JavaScript

// Application Data
const appData = {
  "products": [
    {
      "id": 1,
      "name": "Classic Cotton T-Shirt",
      "brand": "StyleCo",
      "price": 29.99,
      "originalPrice": 39.99,
      "category": "men",
      "subcategory": "t-shirts",
      "images": ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400", "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=400"],
      "colors": ["black", "white", "navy", "gray"],
      "sizes": ["S", "M", "L", "XL"],
      "rating": 4.5,
      "reviews": 124,
      "badges": ["SALE"],
      "description": "Premium cotton t-shirt with classic fit. Made from 100% organic cotton for ultimate comfort and durability. Perfect for casual wear or layering.",
      "inStock": true
    },
    {
      "id": 2,
      "name": "Slim Fit Jeans",
      "brand": "DenimPro",
      "price": 89.99,
      "category": "men",
      "subcategory": "jeans",
      "images": ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=400", "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400"],
      "colors": ["dark-blue", "light-blue", "black"],
      "sizes": ["28", "30", "32", "34", "36"],
      "rating": 4.7,
      "reviews": 89,
      "badges": ["BEST SELLER"],
      "description": "Modern slim fit jeans with stretch comfort. Premium denim with perfect fit and exceptional durability.",
      "inStock": true
    },
    {
      "id": 3,
      "name": "Floral Summer Dress",
      "brand": "FloralFashion",
      "price": 79.99,
      "category": "women",
      "subcategory": "dresses",
      "images": ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400", "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400"],
      "colors": ["floral-pink", "floral-blue", "floral-yellow"],
      "sizes": ["XS", "S", "M", "L"],
      "rating": 4.6,
      "reviews": 156,
      "badges": ["NEW"],
      "description": "Elegant floral dress perfect for summer occasions. Lightweight fabric with beautiful floral patterns.",
      "inStock": true
    },
    {
      "id": 4,
      "name": "Casual Sneakers",
      "brand": "ComfortWalk",
      "price": 129.99,
      "originalPrice": 159.99,
      "category": "shoes",
      "subcategory": "sneakers",
      "images": ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400", "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400"],
      "colors": ["white", "black", "gray"],
      "sizes": ["7", "8", "9", "10", "11"],
      "rating": 4.4,
      "reviews": 203,
      "badges": ["SALE"],
      "description": "Comfortable casual sneakers for everyday wear. Cushioned sole and breathable material.",
      "inStock": true
    },
    {
      "id": 5,
      "name": "Kids Cartoon T-Shirt",
      "brand": "KidsFun",
      "price": 19.99,
      "category": "kids",
      "subcategory": "t-shirts",
      "images": ["https://images.unsplash.com/photo-1503944168849-4d4330d4b40d?w=400", "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400"],
      "colors": ["red", "blue", "yellow"],
      "sizes": ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
      "rating": 4.8,
      "reviews": 78,
      "badges": ["BEST SELLER"],
      "description": "Fun cartoon t-shirt that kids love. Soft fabric with vibrant colors and fun designs.",
      "inStock": true
    },
    {
      "id": 6,
      "name": "Leather Handbag",
      "brand": "LuxuryBags",
      "price": 249.99,
      "category": "accessories",
      "subcategory": "handbags",
      "images": ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400", "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400"],
      "colors": ["brown", "black", "tan"],
      "sizes": ["One Size"],
      "rating": 4.9,
      "reviews": 45,
      "badges": ["LIMITED STOCK"],
      "description": "Premium leather handbag with classic design. Spacious interior with multiple compartments.",
      "inStock": true
    }
  ],
  "categories": [
    {"id": "men", "name": "Men", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"},
    {"id": "women", "name": "Women", "image": "https://images.unsplash.com/photo-1494790108755-2616c0763426?w=400"},
    {"id": "kids", "name": "Kids", "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400"},
    {"id": "shoes", "name": "Shoes", "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400"},
    {"id": "accessories", "name": "Accessories", "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"}
  ],
  "banners": [
    {
      "id": 1,
      "title": "Summer Collection 2025",
      "subtitle": "Up to 50% Off",
      "cta": "Shop Now",
      "image": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
      "countdown": true
    },
    {
      "id": 2,
      "title": "New Arrivals",
      "subtitle": "Trending Fashion",
      "cta": "Discover",
      "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200",
      "countdown": false
    },
    {
      "id": 3,
      "title": "Premium Collection",
      "subtitle": "Luxury Fashion",
      "cta": "Explore",
      "image": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200",
      "countdown": false
    }
  ],
  "occasions": [
    {"name": "Casual", "image": "https://images.unsplash.com/photo-1516762689617-e1cfddf1c5bb?w=300"},
    {"name": "Party", "image": "https://images.unsplash.com/photo-1566479179817-c0b1e0f8e22e?w=300"},
    {"name": "Workwear", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300"},
    {"name": "Summer", "image": "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=300"},
    {"name": "Winter", "image": "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300"}
  ],
  "blogs": [
    {
      "title": "Summer Fashion Trends 2025",
      "excerpt": "Discover the hottest trends for this summer season",
      "image": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
      "date": "May 15, 2025"
    },
    {
      "title": "How to Style Your Wardrobe",
      "excerpt": "Expert tips for creating versatile outfits",
      "image": "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400",
      "date": "May 10, 2025"
    },
    {
      "title": "Sustainable Fashion Guide",
      "excerpt": "Make eco-friendly fashion choices",
      "image": "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400",
      "date": "May 5, 2025"
    }
  ]
};

// Application State
let appState = {
  currentPage: 'homepage',
  currentCategory: null,
  currentProduct: null,
  cart: JSON.parse(localStorage.getItem('fashionhub_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('fashionhub_wishlist') || '[]'),
  filters: {
    priceMin: 0,
    priceMax: 500,
    sizes: [],
    colors: [],
    brands: [],
    sortBy: 'popularity'
  },
  checkoutStep: 1
};

// Utility Functions
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const formatPrice = (price) => `$${price.toFixed(2)}`;

const generateStars = (rating) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  return '⭐'.repeat(fullStars) + (halfStar ? '⭐' : '') + '☆'.repeat(emptyStars);
};

const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save to localStorage:', e);
  }
};

const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Navigation Functions
const showPage = (pageId) => {
  console.log('Navigating to page:', pageId);
  
  // Hide all pages
  $$('.page').forEach(page => {
    page.classList.remove('active');
  });
  
  // Show target page
  const targetPage = $(`#${pageId}`);
  if (targetPage) {
    targetPage.classList.add('active');
    appState.currentPage = pageId;
    console.log('Page shown:', pageId);
  } else {
    console.warn('Page not found:', pageId);
  }
  
  // Update mobile nav
  $$('.nav-item').forEach(item => item.classList.remove('active'));
  const navItem = $(`.nav-item[data-page="${pageId.replace('-page', '')}"]`);
  if (navItem) {
    navItem.classList.add('active');
  }
  
  // Close mobile menu and overlays
  closeMobileMenu();
  closeMiniCart();
  
  // Scroll to top
  window.scrollTo(0, 0);
};

const showCategory = (categoryId) => {
  console.log('Showing category:', categoryId);
  appState.currentCategory = categoryId;
  loadCategoryPage(categoryId);
  showPage('category-page');
};

const showProduct = (productId) => {
  console.log('Showing product:', productId);
  const product = appData.products.find(p => p.id === parseInt(productId));
  if (product) {
    appState.currentProduct = product;
    loadProductDetailPage(product);
    showPage('product-detail-page');
  } else {
    console.warn('Product not found:', productId);
  }
};

// Header Functions
const updateCartCount = () => {
  const count = appState.cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountEl = $('#cart-count');
  const mobileCartBadgeEl = $('#mobile-cart-badge');
  
  if (cartCountEl) cartCountEl.textContent = count;
  if (mobileCartBadgeEl) {
    mobileCartBadgeEl.textContent = count;
    mobileCartBadgeEl.style.display = count > 0 ? 'flex' : 'none';
  }
};

const updateWishlistCount = () => {
  const count = appState.wishlist.length;
  const wishlistCountEl = $('#wishlist-count');
  if (wishlistCountEl) wishlistCountEl.textContent = count;
};

// Search Functions
const performSearch = (query) => {
  const suggestionsEl = $('#search-suggestions');
  if (!suggestionsEl) return;
  
  if (!query || query.length < 2) {
    suggestionsEl.style.display = 'none';
    return;
  }
  
  const results = appData.products.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.brand.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);
  
  const suggestionsHtml = results.map(product => `
    <div class="search-suggestion" data-product-id="${product.id}">
      <img src="${product.images[0]}" alt="${product.name}" class="suggestion-image">
      <div class="suggestion-info">
        <h4>${product.name}</h4>
        <p>${product.brand} • ${formatPrice(product.price)}</p>
      </div>
    </div>
  `).join('');
  
  suggestionsEl.innerHTML = suggestionsHtml;
  suggestionsEl.style.display = results.length > 0 ? 'block' : 'none';
  
  // Add click handlers to suggestions
  $$('.search-suggestion').forEach(suggestion => {
    suggestion.addEventListener('click', (e) => {
      const productId = e.currentTarget.dataset.productId;
      showProduct(productId);
      $('#search-input').value = '';
      suggestionsEl.style.display = 'none';
    });
  });
};

// Mobile Menu Functions
const openMobileMenu = () => {
  const mobileNav = $('#mobile-nav');
  if (mobileNav) mobileNav.classList.add('active');
};

const closeMobileMenu = () => {
  const mobileNav = $('#mobile-nav');
  if (mobileNav) mobileNav.classList.remove('active');
};

// Mini Cart Functions
const openMiniCart = () => {
  updateMiniCart();
  const miniCart = $('#mini-cart');
  if (miniCart) miniCart.classList.add('active');
};

const closeMiniCart = () => {
  const miniCart = $('#mini-cart');
  if (miniCart) miniCart.classList.remove('active');
};

const updateMiniCart = () => {
  const cartItems = $('#mini-cart-items');
  const totalEl = $('#mini-cart-total');
  
  if (!cartItems || !totalEl) return;
  
  if (appState.cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
    totalEl.textContent = '0.00';
    return;
  }
  
  const itemsHtml = appState.cart.map(item => {
    const product = appData.products.find(p => p.id === item.productId);
    if (!product) return '';
    
    return `
      <div class="mini-cart-item">
        <img src="${product.images[0]}" alt="${product.name}" class="mini-cart-item-image">
        <div class="mini-cart-item-info">
          <h4>${product.name}</h4>
          <p>Size: ${item.size} • Color: ${item.color}</p>
          <p>Qty: ${item.quantity}</p>
          <div class="mini-cart-item-price">${formatPrice(product.price * item.quantity)}</div>
        </div>
      </div>
    `;
  }).join('');
  
  cartItems.innerHTML = itemsHtml;
  
  const total = appState.cart.reduce((sum, item) => {
    const product = appData.products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  
  totalEl.textContent = total.toFixed(2);
};

// Hero Carousel Functions
const initHeroCarousel = () => {
  const track = $('#carousel-track');
  const dots = $('#hero-dots');
  
  if (!track || !dots) return;
  
  // Create slides
  const slidesHtml = appData.banners.map((banner, index) => `
    <div class="hero-slide" style="background-image: url('${banner.image}')">
      <div class="hero-content">
        <h2>${banner.title}</h2>
        <p>${banner.subtitle}</p>
        ${banner.countdown ? `
          <div class="countdown-timer" id="countdown-${banner.id}">
            <div class="countdown-item">
              <span class="countdown-number" id="days-${banner.id}">02</span>
              <span class="countdown-label">Days</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number" id="hours-${banner.id}">14</span>
              <span class="countdown-label">Hours</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number" id="minutes-${banner.id}">35</span>
              <span class="countdown-label">Minutes</span>
            </div>
            <div class="countdown-item">
              <span class="countdown-number" id="seconds-${banner.id}">42</span>
              <span class="countdown-label">Seconds</span>
            </div>
          </div>
        ` : ''}
        <button class="btn btn--primary btn--lg">${banner.cta}</button>
      </div>
    </div>
  `).join('');
  
  track.innerHTML = slidesHtml;
  
  // Create dots
  const dotsHtml = appData.banners.map((_, index) => 
    `<div class="carousel-dot ${index === 0 ? 'active' : ''}" data-slide="${index}"></div>`
  ).join('');
  
  dots.innerHTML = dotsHtml;
  
  let currentSlide = 0;
  const totalSlides = appData.banners.length;
  
  const updateSlide = (slideIndex) => {
    track.style.transform = `translateX(-${slideIndex * (100 / totalSlides)}%)`;
    
    $$('.carousel-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === slideIndex);
    });
    
    currentSlide = slideIndex;
  };
  
  // Dot navigation
  $$('.carousel-dot').forEach((dot, index) => {
    dot.addEventListener('click', () => updateSlide(index));
  });
  
  // Arrow navigation
  const prevBtn = $('#hero-prev');
  const nextBtn = $('#hero-next');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
    });
  }
  
  // Auto-advance
  setInterval(() => {
    updateSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
  }, 5000);
};

// Homepage Functions
const loadHomepage = () => {
  // Load categories
  const categoriesGrid = $('#categories-grid');
  if (categoriesGrid) {
    const categoriesHtml = appData.categories.map(category => `
      <div class="category-card" data-category="${category.id}">
        <img src="${category.image}" alt="${category.name}">
        <div class="category-overlay">
          <span>${category.name}</span>
        </div>
      </div>
    `).join('');
    categoriesGrid.innerHTML = categoriesHtml;
    
    // Add category click handlers
    $$('.category-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const categoryId = e.currentTarget.dataset.category;
        showCategory(categoryId);
      });
    });
  }
  
  // Load category shortcuts
  const shortcutsScroll = $('#shortcuts-scroll');
  if (shortcutsScroll) {
    const shortcutsHtml = appData.categories.map(category => `
      <div class="shortcut-item" data-category="${category.id}">
        <div class="shortcut-icon">${category.name.charAt(0)}</div>
        <div class="shortcut-label">${category.name}</div>
      </div>
    `).join('');
    shortcutsScroll.innerHTML = shortcutsHtml;
    
    // Add shortcut click handlers
    $$('.shortcut-item').forEach(item => {
      item.addEventListener('click', (e) => {
        const categoryId = e.currentTarget.dataset.category;
        showCategory(categoryId);
      });
    });
  }
  
  // Load trending products
  const trendingCarousel = $('#trending-carousel');
  if (trendingCarousel) {
    const trendingProducts = appData.products.slice(0, 4);
    loadProductCarousel(trendingCarousel, trendingProducts);
  }
  
  // Load best sellers
  const bestSellersGrid = $('#best-sellers-grid');
  if (bestSellersGrid) {
    const bestSellers = appData.products.filter(p => p.badges && p.badges.includes('BEST SELLER'));
    loadProductGrid(bestSellersGrid, bestSellers);
  }
  
  // Load occasions
  const occasionsGrid = $('#occasions-grid');
  if (occasionsGrid) {
    const occasionsHtml = appData.occasions.map(occasion => `
      <div class="occasion-card">
        <img src="${occasion.image}" alt="${occasion.name}">
        <div class="occasion-overlay">
          <span>${occasion.name}</span>
        </div>
      </div>
    `).join('');
    occasionsGrid.innerHTML = occasionsHtml;
  }
  
  // Load blog posts
  const blogGrid = $('#blog-grid');
  if (blogGrid) {
    const blogHtml = appData.blogs.map(blog => `
      <div class="blog-card">
        <img src="${blog.image}" alt="${blog.title}" class="blog-image">
        <div class="blog-content">
          <h3>${blog.title}</h3>
          <p>${blog.excerpt}</p>
          <div class="blog-date">${blog.date}</div>
        </div>
      </div>
    `).join('');
    blogGrid.innerHTML = blogHtml;
  }
};

const loadProductCarousel = (container, products) => {
  if (!container) return;
  const productsHtml = products.map(product => createProductCard(product)).join('');
  container.innerHTML = productsHtml;
  addProductCardHandlers();
};

const loadProductGrid = (container, products) => {
  if (!container) return;
  const productsHtml = products.map(product => createProductCard(product)).join('');
  container.innerHTML = productsHtml;
  addProductCardHandlers();
};

const createProductCard = (product) => {
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  
  return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="product-image-container">
        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
        ${product.images[1] ? `<img src="${product.images[1]}" alt="${product.name}" class="product-image secondary">` : ''}
        
        <div class="product-badges">
          ${product.badges ? product.badges.map(badge => `<span class="product-badge badge-${badge.toLowerCase().replace(' ', '-')}">${badge}</span>`).join('') : ''}
        </div>
        
        <div class="product-actions">
          <button class="product-action-btn wishlist-btn" data-product-id="${product.id}" title="Add to Wishlist">❤️</button>
          <button class="product-action-btn quick-view-btn" data-product-id="${product.id}" title="Quick View">👁️</button>
        </div>
      </div>
      
      <div class="product-info">
        <div class="product-brand">${product.brand}</div>
        <h3 class="product-name">${product.name}</h3>
        <div class="product-rating">
          <span class="product-stars">${generateStars(product.rating)}</span>
          <span class="product-reviews">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="current-price">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="original-price">${formatPrice(product.originalPrice)}</span>` : ''}
          ${discount > 0 ? `<span class="discount-percent">${discount}% OFF</span>` : ''}
        </div>
        <button class="btn btn--primary btn--sm quick-add-btn" data-product-id="${product.id}">Quick Add</button>
      </div>
    </div>
  `;
};

const addProductCardHandlers = () => {
  // Product card clicks
  $$('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't navigate if clicking action buttons
      if (e.target.closest('.product-action-btn') || e.target.closest('.quick-add-btn')) {
        e.stopPropagation();
        return;
      }
      const productId = card.dataset.productId;
      showProduct(productId);
    });
  });
  
  // Wishlist buttons
  $$('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(btn.dataset.productId);
      toggleWishlist(productId);
    });
  });
  
  // Quick view buttons
  $$('.quick-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(btn.dataset.productId);
      showQuickView(productId);
    });
  });
  
  // Quick add buttons
  $$('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const productId = parseInt(btn.dataset.productId);
      quickAddToCart(productId);
    });
  });
};

// Category Page Functions
const loadCategoryPage = (categoryId) => {
  const category = appData.categories.find(c => c.id === categoryId);
  if (!category) return;
  
  // Update breadcrumb and title
  const breadcrumbCategory = $('#breadcrumb-category');
  const categoryTitle = $('#category-title');
  
  if (breadcrumbCategory) breadcrumbCategory.textContent = category.name;
  if (categoryTitle) categoryTitle.textContent = category.name;
  
  // Load category banner
  const categoryBanner = $('#category-banner');
  if (categoryBanner) {
    categoryBanner.innerHTML = `
      <div style="background-image: url('${category.image}'); height: 100%; background-size: cover; background-position: center; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.7);">
        ${category.name} Collection
      </div>
    `;
  }
  
  // Filter products by category
  const categoryProducts = appData.products.filter(p => p.category === categoryId);
  
  // Load filters
  loadFilters(categoryProducts);
  
  // Load products
  loadFilteredProducts(categoryProducts);
  
  // Update product count
  const productsCount = $('#products-count');
  if (productsCount) productsCount.textContent = `${categoryProducts.length} products`;
};

const loadFilters = (products) => {
  // Load size filter
  const sizeFilter = $('#size-filter');
  if (sizeFilter) {
    const allSizes = [...new Set(products.flatMap(p => p.sizes || []))];
    const sizeHtml = allSizes.map(size => `
      <label class="filter-option">
        <input type="checkbox" value="${size}" name="size">
        ${size}
      </label>
    `).join('');
    sizeFilter.innerHTML = sizeHtml;
  }
  
  // Load color filter
  const colorFilter = $('#color-filter');
  if (colorFilter) {
    const allColors = [...new Set(products.flatMap(p => p.colors || []))];
    const colorHtml = allColors.map(color => `
      <div class="color-swatch color-${color}" data-color="${color}" title="${color}"></div>
    `).join('');
    colorFilter.innerHTML = colorHtml;
  }
  
  // Load brand filter
  const brandFilter = $('#brand-filter');
  if (brandFilter) {
    const allBrands = [...new Set(products.map(p => p.brand))];
    const brandHtml = allBrands.map(brand => `
      <label class="filter-option">
        <input type="checkbox" value="${brand}" name="brand">
        ${brand}
      </label>
    `).join('');
    brandFilter.innerHTML = brandHtml;
  }
  
  // Add filter event listeners
  addFilterHandlers();
};

const addFilterHandlers = () => {
  // Price range inputs
  const priceMin = $('#price-min');
  const priceMax = $('#price-max');
  const priceMinInput = $('#price-min-input');
  const priceMaxInput = $('#price-max-input');
  
  if (priceMin && priceMinInput) {
    priceMin.addEventListener('input', (e) => {
      appState.filters.priceMin = parseInt(e.target.value);
      priceMinInput.value = e.target.value;
      applyFilters();
    });
    
    priceMinInput.addEventListener('input', (e) => {
      appState.filters.priceMin = parseInt(e.target.value);
      priceMin.value = e.target.value;
      applyFilters();
    });
  }
  
  if (priceMax && priceMaxInput) {
    priceMax.addEventListener('input', (e) => {
      appState.filters.priceMax = parseInt(e.target.value);
      priceMaxInput.value = e.target.value;
      applyFilters();
    });
    
    priceMaxInput.addEventListener('input', (e) => {
      appState.filters.priceMax = parseInt(e.target.value);
      priceMax.value = e.target.value;
      applyFilters();
    });
  }
  
  // Size filters
  $$('input[name="size"]').forEach(input => {
    input.addEventListener('change', (e) => {
      if (e.target.checked) {
        appState.filters.sizes.push(e.target.value);
      } else {
        appState.filters.sizes = appState.filters.sizes.filter(s => s !== e.target.value);
      }
      applyFilters();
    });
  });
  
  // Color filters
  $$('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', (e) => {
      const color = e.target.dataset.color;
      if (e.target.classList.contains('selected')) {
        e.target.classList.remove('selected');
        appState.filters.colors = appState.filters.colors.filter(c => c !== color);
      } else {
        e.target.classList.add('selected');
        appState.filters.colors.push(color);
      }
      applyFilters();
    });
  });
  
  // Brand filters
  $$('input[name="brand"]').forEach(input => {
    input.addEventListener('change', (e) => {
      if (e.target.checked) {
        appState.filters.brands.push(e.target.value);
      } else {
        appState.filters.brands = appState.filters.brands.filter(b => b !== e.target.value);
      }
      applyFilters();
    });
  });
  
  // Sort dropdown
  const sortSelect = $('#sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      appState.filters.sortBy = e.target.value;
      applyFilters();
    });
  }
  
  // Clear filters
  const clearFilters = $('#clear-filters');
  if (clearFilters) {
    clearFilters.addEventListener('click', () => {
      clearAllFilters();
    });
  }
  
  // View toggle
  $$('.view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      $$('.view-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const view = e.target.dataset.view;
      const productsGrid = $('#products-grid');
      if (productsGrid) {
        if (view === 'list') {
          productsGrid.classList.add('list-view');
        } else {
          productsGrid.classList.remove('list-view');
        }
      }
    });
  });
};

const applyFilters = () => {
  if (!appState.currentCategory) return;
  const categoryProducts = appData.products.filter(p => p.category === appState.currentCategory);
  loadFilteredProducts(categoryProducts);
};

const loadFilteredProducts = (products) => {
  let filteredProducts = products.filter(product => {
    // Price filter
    if (product.price < appState.filters.priceMin || product.price > appState.filters.priceMax) {
      return false;
    }
    
    // Size filter
    if (appState.filters.sizes.length > 0) {
      if (!product.sizes || !product.sizes.some(size => appState.filters.sizes.includes(size))) {
        return false;
      }
    }
    
    // Color filter
    if (appState.filters.colors.length > 0) {
      if (!product.colors || !product.colors.some(color => appState.filters.colors.includes(color))) {
        return false;
      }
    }
    
    // Brand filter
    if (appState.filters.brands.length > 0) {
      if (!appState.filters.brands.includes(product.brand)) {
        return false;
      }
    }
    
    return true;
  });
  
  // Apply sorting
  filteredProducts.sort((a, b) => {
    switch (appState.filters.sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      default: // popularity
        return b.reviews - a.reviews;
    }
  });
  
  // Load products grid
  const productsGrid = $('#products-grid');
  if (productsGrid) {
    loadProductGrid(productsGrid, filteredProducts);
  }
  
  // Update product count
  const productsCount = $('#products-count');
  if (productsCount) {
    productsCount.textContent = `${filteredProducts.length} products`;
  }
};

const clearAllFilters = () => {
  appState.filters = {
    priceMin: 0,
    priceMax: 500,
    sizes: [],
    colors: [],
    brands: [],
    sortBy: 'popularity'
  };
  
  // Reset UI elements
  const priceMin = $('#price-min');
  const priceMax = $('#price-max');
  const priceMinInput = $('#price-min-input');
  const priceMaxInput = $('#price-max-input');
  const sortSelect = $('#sort-select');
  
  if (priceMin) priceMin.value = 0;
  if (priceMax) priceMax.value = 500;
  if (priceMinInput) priceMinInput.value = 0;
  if (priceMaxInput) priceMaxInput.value = 500;
  if (sortSelect) sortSelect.value = 'popularity';
  
  $$('input[name="size"]').forEach(input => input.checked = false);
  $$('input[name="brand"]').forEach(input => input.checked = false);
  $$('.color-swatch').forEach(swatch => swatch.classList.remove('selected'));
  
  applyFilters();
};

// Product Detail Page Functions
const loadProductDetailPage = (product) => {
  // Update breadcrumb
  const category = appData.categories.find(c => c.id === product.category);
  const breadcrumbCategory = $('#product-breadcrumb-category');
  const breadcrumbName = $('#product-breadcrumb-name');
  
  if (breadcrumbCategory && category) breadcrumbCategory.textContent = category.name;
  if (breadcrumbName) breadcrumbName.textContent = product.name;
  
  // Update product info
  const brandEl = $('#product-brand');
  const titleEl = $('#product-title');
  const starsEl = $('#product-stars');
  const ratingTextEl = $('#rating-text');
  
  if (brandEl) brandEl.textContent = product.brand;
  if (titleEl) titleEl.textContent = product.name;
  if (starsEl) starsEl.textContent = generateStars(product.rating);
  if (ratingTextEl) ratingTextEl.textContent = `(${product.reviews} reviews)`;
  
  // Update pricing
  const currentPriceEl = $('#current-price');
  const originalPriceEl = $('#original-price');
  const discountBadgeEl = $('#discount-badge');
  
  if (currentPriceEl) currentPriceEl.textContent = formatPrice(product.price);
  
  if (product.originalPrice && originalPriceEl && discountBadgeEl) {
    originalPriceEl.textContent = formatPrice(product.originalPrice);
    originalPriceEl.style.display = 'inline';
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    discountBadgeEl.textContent = `${discount}% OFF`;
    discountBadgeEl.style.display = 'inline';
  } else {
    if (originalPriceEl) originalPriceEl.style.display = 'none';
    if (discountBadgeEl) discountBadgeEl.style.display = 'none';
  }
  
  // Update images
  const mainImage = $('#main-product-image');
  const thumbnailsContainer = $('#thumbnail-images');
  
  if (mainImage) {
    mainImage.src = product.images[0];
    mainImage.alt = product.name;
  }
  
  if (thumbnailsContainer) {
    const thumbnailsHtml = product.images.map((image, index) => `
      <div class="thumbnail ${index === 0 ? 'active' : ''}" data-image="${image}">
        <img src="${image}" alt="${product.name}">
      </div>
    `).join('');
    thumbnailsContainer.innerHTML = thumbnailsHtml;
    
    // Add thumbnail handlers
    $$('.thumbnail').forEach(thumb => {
      thumb.addEventListener('click', (e) => {
        $$('.thumbnail').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        if (mainImage) mainImage.src = thumb.dataset.image;
      });
    });
  }
  
  // Update size options
  const sizeSelect = $('#size-select');
  if (sizeSelect && product.sizes) {
    const sizeOptions = product.sizes.map(size => `<option value="${size}">${size}</option>`).join('');
    sizeSelect.innerHTML = '<option value="">Select Size</option>' + sizeOptions;
  }
  
  // Update color options
  const colorOptions = $('#color-options');
  if (colorOptions && product.colors) {
    const colorOptionsHtml = product.colors.map(color => `
      <div class="color-option color-${color}" data-color="${color}" title="${color}"></div>
    `).join('');
    colorOptions.innerHTML = colorOptionsHtml;
    
    // Add color handlers
    $$('.color-option').forEach(option => {
      option.addEventListener('click', (e) => {
        $$('.color-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
      });
    });
  }
  
  // Update description
  const descriptionContent = $('#product-description-content');
  if (descriptionContent) {
    descriptionContent.innerHTML = `
      <h4>Product Details</h4>
      <p>${product.description}</p>
      <h4>Features</h4>
      <ul>
        <li>Premium quality materials</li>
        <li>Comfortable fit</li>
        <li>Easy care instructions</li>
        <li>Available in multiple colors and sizes</li>
      </ul>
      <h4>Care Instructions</h4>
      <p>Machine wash cold, tumble dry low. Do not bleach.</p>
    `;
  }
  
  // Load related products
  const relatedProducts = appData.products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const relatedContainer = $('#related-products');
  if (relatedContainer) {
    loadProductGrid(relatedContainer, relatedProducts);
  }
  
  // Update mobile sticky cart
  const stickyPrice = $('#sticky-price');
  const stickyName = $('#sticky-name');
  if (stickyPrice) stickyPrice.textContent = formatPrice(product.price);
  if (stickyName) stickyName.textContent = product.name;
  
  // Show mobile sticky cart on mobile
  if (window.innerWidth <= 768) {
    const mobileStickyCart = $('#mobile-sticky-cart');
    if (mobileStickyCart) mobileStickyCart.classList.add('active');
  }
  
  // Update reviews section
  loadProductReviews(product);
};

const loadProductReviews = (product) => {
  const avgRating = $('#avg-rating');
  const avgRatingStars = $('#avg-rating-stars');
  const totalReviews = $('#total-reviews');
  const reviewsList = $('#reviews-list');
  
  if (avgRating) avgRating.textContent = product.rating.toFixed(1);
  if (avgRatingStars) avgRatingStars.textContent = generateStars(product.rating);
  if (totalReviews) totalReviews.textContent = `${product.reviews} reviews`;
  
  // Generate sample reviews
  const sampleReviews = [
    {
      name: "Sarah M.",
      rating: 5,
      date: "2 weeks ago",
      text: "Amazing quality! Fits perfectly and the material is so comfortable. Highly recommend!"
    },
    {
      name: "John D.",
      rating: 4,
      date: "1 month ago",
      text: "Great product overall. Good value for money. Shipping was fast too."
    },
    {
      name: "Emily R.",
      rating: 5,
      date: "3 weeks ago",
      text: "Love this! Exactly as described and the color is beautiful. Will definitely buy again."
    }
  ];
  
  if (reviewsList) {
    const reviewsHtml = sampleReviews.map(review => `
      <div class="review-item">
        <div class="review-header">
          <div class="reviewer-name">${review.name}</div>
          <div class="review-date">${review.date}</div>
        </div>
        <div class="review-rating">${generateStars(review.rating)}</div>
        <div class="review-text">${review.text}</div>
      </div>
    `).join('');
    reviewsList.innerHTML = reviewsHtml;
  }
};

// Cart Functions
const addToCart = (productId, size, color, quantity = 1) => {
  const product = appData.products.find(p => p.id === productId);
  if (!product) return;
  
  if (!size) {
    showNotification('Please select a size', 'error');
    return;
  }
  
  if (!color) {
    showNotification('Please select a color', 'error');
    return;
  }
  
  const existingItem = appState.cart.find(item => 
    item.productId === productId && item.size === size && item.color === color
  );
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    appState.cart.push({
      productId,
      size,
      color,
      quantity,
      addedAt: new Date().toISOString()
    });
  }
  
  saveToLocalStorage('fashionhub_cart', appState.cart);
  updateCartCount();
  updateMiniCart();
  
  showNotification('Product added to cart!', 'success');
};

const quickAddToCart = (productId) => {
  const product = appData.products.find(p => p.id === productId);
  if (!product) return;
  
  // Use first available size and color for quick add
  const size = product.sizes ? product.sizes[0] : 'One Size';
  const color = product.colors ? product.colors[0] : 'Default';
  
  addToCart(productId, size, color, 1);
};

const removeFromCart = (productId, size, color) => {
  appState.cart = appState.cart.filter(item => 
    !(item.productId === productId && item.size === size && item.color === color)
  );
  
  saveToLocalStorage('fashionhub_cart', appState.cart);
  updateCartCount();
  loadCartPage();
  updateMiniCart();
};

const updateCartQuantity = (productId, size, color, newQuantity) => {
  const item = appState.cart.find(item => 
    item.productId === productId && item.size === size && item.color === color
  );
  
  if (item) {
    if (newQuantity <= 0) {
      removeFromCart(productId, size, color);
    } else {
      item.quantity = newQuantity;
      saveToLocalStorage('fashionhub_cart', appState.cart);
      updateCartCount();
      loadCartPage();
      updateMiniCart();
    }
  }
};

// Wishlist Functions
const toggleWishlist = (productId) => {
  const index = appState.wishlist.findIndex(item => item.productId === productId);
  
  if (index > -1) {
    appState.wishlist.splice(index, 1);
    showNotification('Removed from wishlist', 'info');
  } else {
    appState.wishlist.push({
      productId,
      addedAt: new Date().toISOString()
    });
    showNotification('Added to wishlist!', 'success');
  }
  
  saveToLocalStorage('fashionhub_wishlist', appState.wishlist);
  updateWishlistCount();
  
  if (appState.currentPage === 'wishlist-page') {
    loadWishlistPage();
  }
};

// Cart Page Functions
const loadCartPage = () => {
  const cartContent = $('#cart-content');
  const emptyCart = $('#empty-cart');
  
  if (!cartContent || !emptyCart) return;
  
  if (appState.cart.length === 0) {
    cartContent.style.display = 'none';
    emptyCart.classList.add('active');
    return;
  }
  
  cartContent.style.display = 'grid';
  emptyCart.classList.remove('active');
  
  const cartItems = $('#cart-items');
  if (!cartItems) return;
  
  const cartItemsHtml = appState.cart.map(item => {
    const product = appData.products.find(p => p.id === item.productId);
    if (!product) return '';
    
    const subtotal = product.price * item.quantity;
    
    return `
      <div class="cart-item">
        <img src="${product.images[0]}" alt="${product.name}" class="cart-item-image">
        <div class="cart-item-details">
          <div class="cart-item-header">
            <h3 class="cart-item-name">${product.name}</h3>
            <button class="cart-item-remove" data-product-id="${product.id}" data-size="${item.size}" data-color="${item.color}">×</button>
          </div>
          <div class="cart-item-info">
            <span>Size: ${item.size}</span> • <span>Color: ${item.color}</span>
            <br>
            <span>Brand: ${product.brand}</span>
          </div>
          <div class="cart-item-footer">
            <div class="cart-item-quantity">
              <label>Quantity:</label>
              <select data-product-id="${product.id}" data-size="${item.size}" data-color="${item.color}" class="quantity-select">
                ${[1,2,3,4,5,6,7,8,9,10].map(qty => 
                  `<option value="${qty}" ${qty === item.quantity ? 'selected' : ''}>${qty}</option>`
                ).join('')}
              </select>
            </div>
            <div class="cart-item-price">${formatPrice(subtotal)}</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  cartItems.innerHTML = cartItemsHtml;
  
  // Add event handlers
  $$('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.target.dataset.productId);
      const size = e.target.dataset.size;
      const color = e.target.dataset.color;
      removeFromCart(productId, size, color);
    });
  });
  
  $$('.quantity-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const productId = parseInt(e.target.dataset.productId);
      const size = e.target.dataset.size;
      const color = e.target.dataset.color;
      const newQuantity = parseInt(e.target.value);
      updateCartQuantity(productId, size, color, newQuantity);
    });
  });
  
  // Update cart summary
  updateCartSummary();
};

const updateCartSummary = () => {
  const subtotal = appState.cart.reduce((sum, item) => {
    const product = appData.products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
  
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 5.99;
  
  const giftWrapCheckbox = $('#gift-wrap-checkbox');
  const giftWrap = giftWrapCheckbox && giftWrapCheckbox.checked ? 5.00 : 0;
  const total = subtotal + tax + shipping + giftWrap;
  
  const elements = {
    '#cart-subtotal': subtotal,
    '#cart-tax': tax,
    '#cart-total': total,
    '#checkout-subtotal': subtotal,
    '#checkout-tax': tax,
    '#checkout-total': total
  };
  
  Object.entries(elements).forEach(([selector, value]) => {
    const el = $(selector);
    if (el) el.textContent = formatPrice(value);
  });
  
  const shippingElements = ['#cart-shipping', '#checkout-shipping'];
  shippingElements.forEach(selector => {
    const el = $(selector);
    if (el) el.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  });
};

// Wishlist Page Functions
const loadWishlistPage = () => {
  const wishlistContent = $('#wishlist-content');
  const emptyWishlist = $('#empty-wishlist');
  
  if (!wishlistContent || !emptyWishlist) return;
  
  if (appState.wishlist.length === 0) {
    wishlistContent.style.display = 'none';
    emptyWishlist.classList.add('active');
    return;
  }
  
  wishlistContent.style.display = 'block';
  emptyWishlist.classList.remove('active');
  
  const wishlistItems = $('#wishlist-items');
  if (!wishlistItems) return;
  
  const wishlistItemsHtml = appState.wishlist.map(item => {
    const product = appData.products.find(p => p.id === item.productId);
    if (!product) return '';
    
    return `
      <div class="wishlist-item">
        <button class="wishlist-item-remove" data-product-id="${product.id}">×</button>
        <img src="${product.images[0]}" alt="${product.name}" class="wishlist-item-image">
        <div class="wishlist-item-info">
          <h3 class="wishlist-item-name">${product.name}</h3>
          <div class="wishlist-item-price">${formatPrice(product.price)}</div>
          <button class="btn btn--primary btn--sm" onclick="showProduct(${product.id})">View Details</button>
        </div>
      </div>
    `;
  }).join('');
  
  wishlistItems.innerHTML = wishlistItemsHtml;
  
  // Add remove handlers
  $$('.wishlist-item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productId = parseInt(e.target.dataset.productId);
      toggleWishlist(productId);
    });
  });
};

// Checkout Functions
const loadCheckoutPage = () => {
  if (appState.cart.length === 0) {
    showPage('cart-page');
    return;
  }
  
  // Load checkout summary
  const summaryItems = $('#checkout-summary-items');
  if (summaryItems) {
    const summaryItemsHtml = appState.cart.map(item => {
      const product = appData.products.find(p => p.id === item.productId);
      if (!product) return '';
      
      return `
        <div class="checkout-summary-item">
          <span>${product.name} (${item.quantity}x)</span>
          <span>${formatPrice(product.price * item.quantity)}</span>
        </div>
      `;
    }).join('');
    summaryItems.innerHTML = summaryItemsHtml;
  }
  
  updateCartSummary();
  updateCheckoutStep();
};

const nextCheckoutStep = () => {
  if (appState.checkoutStep < 3) {
    appState.checkoutStep++;
    updateCheckoutStep();
  }
};

const prevCheckoutStep = () => {
  if (appState.checkoutStep > 1) {
    appState.checkoutStep--;
    updateCheckoutStep();
  }
};

const updateCheckoutStep = () => {
  // Update progress indicators
  $$('.progress-step').forEach((step, index) => {
    if (index + 1 <= appState.checkoutStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
  
  // Show current step content
  $$('.checkout-step').forEach((step, index) => {
    if (index + 1 === appState.checkoutStep) {
      step.classList.add('active');
    } else {
      step.classList.remove('active');
    }
  });
};

const placeOrder = () => {
  showNotification('Order placed successfully! 🎉', 'success');
  
  // Clear cart
  appState.cart = [];
  saveToLocalStorage('fashionhub_cart', appState.cart);
  updateCartCount();
  
  // Reset checkout
  appState.checkoutStep = 1;
  updateCheckoutStep();
  
  // Go to homepage
  setTimeout(() => {
    showPage('homepage');
  }, 2000);
};

// Modal Functions
const showQuickView = (productId) => {
  const product = appData.products.find(p => p.id === productId);
  if (!product) return;
  
  // Update quick view content
  const elements = {
    '#quick-view-img': { prop: 'src', value: product.images[0] },
    '#quick-view-title': { prop: 'textContent', value: product.name },
    '#quick-view-price': { prop: 'textContent', value: formatPrice(product.price) },
    '#quick-view-stars': { prop: 'textContent', value: generateStars(product.rating) },
    '#quick-view-reviews': { prop: 'textContent', value: `(${product.reviews})` }
  };
  
  Object.entries(elements).forEach(([selector, {prop, value}]) => {
    const el = $(selector);
    if (el) el[prop] = value;
  });
  
  const originalPriceEl = $('#quick-view-original-price');
  if (originalPriceEl) {
    if (product.originalPrice) {
      originalPriceEl.textContent = formatPrice(product.originalPrice);
      originalPriceEl.style.display = 'inline';
    } else {
      originalPriceEl.style.display = 'none';
    }
  }
  
  // Update size options
  const sizeSelect = $('#quick-view-size');
  if (sizeSelect && product.sizes) {
    const sizeOptions = product.sizes.map(size => `<option value="${size}">${size}</option>`).join('');
    sizeSelect.innerHTML = '<option value="">Select Size</option>' + sizeOptions;
  }
  
  // Update color options
  const colorsContainer = $('#quick-view-colors');
  if (colorsContainer && product.colors) {
    const colorHtml = product.colors.map(color => `
      <div class="color-option color-${color}" data-color="${color}" title="${color}"></div>
    `).join('');
    colorsContainer.innerHTML = colorHtml;
    
    // Add color handlers
    $$('#quick-view-colors .color-option').forEach(option => {
      option.addEventListener('click', (e) => {
        $$('#quick-view-colors .color-option').forEach(o => o.classList.remove('selected'));
        option.classList.add('selected');
      });
    });
  }
  
  // Update handlers
  const quickAddBtn = $('#quick-add-to-cart');
  const viewFullBtn = $('#view-full-product');
  
  if (quickAddBtn) {
    quickAddBtn.onclick = () => {
      const size = $('#quick-view-size')?.value;
      const colorOption = $('#quick-view-colors .color-option.selected');
      const color = colorOption ? colorOption.dataset.color : (product.colors ? product.colors[0] : 'Default');
      
      if (!size && product.sizes && product.sizes.length > 0) {
        showNotification('Please select a size', 'error');
        return;
      }
      
      addToCart(productId, size || 'One Size', color, 1);
      closeModal('quick-view-modal');
    };
  }
  
  if (viewFullBtn) {
    viewFullBtn.onclick = () => {
      closeModal('quick-view-modal');
      showProduct(productId);
    };
  }
  
  showModal('quick-view-modal');
};

const showModal = (modalId) => {
  const modal = $('#' + modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

const closeModal = (modalId) => {
  const modal = $('#' + modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
};

// Notification Functions
const showNotification = (message, type = 'info') => {
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-base);
    padding: 16px 20px;
    box-shadow: var(--shadow-lg);
    z-index: 4000;
    max-width: 300px;
    opacity: 0;
    transform: translateX(100%);
    transition: all 0.3s ease;
  `;
  
  if (type === 'success') {
    notification.style.borderColor = 'var(--color-success)';
    notification.style.color = 'var(--color-success)';
  } else if (type === 'error') {
    notification.style.borderColor = 'var(--color-error)';
    notification.style.color = 'var(--color-error)';
  }
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (document.body.contains(notification)) {
        document.body.removeChild(notification);
      }
    }, 300);
  }, 3000);
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing app...');
  
  // Initialize app
  initHeroCarousel();
  loadHomepage();
  updateCartCount();
  updateWishlistCount();
  
  // Header navigation
  $$('.header-nav a, .mobile-nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = e.target.dataset.category;
      console.log('Header nav clicked:', category);
      
      if (category && category !== 'sale') {
        showCategory(category);
      } else if (category === 'sale') {
        // Show sale products
        appState.currentCategory = 'sale';
        const saleProducts = appData.products.filter(p => p.badges && p.badges.includes('SALE'));
        const categoryTitle = $('#category-title');
        const breadcrumbCategory = $('#breadcrumb-category');
        
        if (categoryTitle) categoryTitle.textContent = 'Sale';
        if (breadcrumbCategory) breadcrumbCategory.textContent = 'Sale';
        
        loadFilteredProducts(saleProducts);
        showPage('category-page');
      }
    });
  });
  
  // Logo click to go home
  const logo = $('.logo h1');
  if (logo) {
    logo.addEventListener('click', () => {
      console.log('Logo clicked, going home');
      showPage('homepage');
    });
    logo.style.cursor = 'pointer';
  }
  
  // Mobile menu
  const mobileMenuBtn = $('#mobile-menu-btn');
  const closeMobileNavBtn = $('#close-mobile-nav');
  
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
  if (closeMobileNavBtn) closeMobileNavBtn.addEventListener('click', closeMobileMenu);
  
  // Search
  const searchInput = $('#search-input');
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      performSearch(e.target.value);
    }, 300));
  }
  
  // Hide search suggestions when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
      const suggestions = $('#search-suggestions');
      if (suggestions) suggestions.style.display = 'none';
    }
  });
  
  // Cart and wishlist
  const cartBtn = $('#cart-btn');
  const closeMiniCartBtn = $('#close-mini-cart');
  const viewCartBtn = $('#view-cart-btn');
  const wishlistBtn = $('#wishlist-btn');
  
  if (cartBtn) cartBtn.addEventListener('click', openMiniCart);
  if (closeMiniCartBtn) closeMiniCartBtn.addEventListener('click', closeMiniCart);
  if (viewCartBtn) {
    viewCartBtn.addEventListener('click', () => {
      closeMiniCart();
      loadCartPage();
      showPage('cart-page');
    });
  }
  if (wishlistBtn) {
    wishlistBtn.addEventListener('click', () => {
      loadWishlistPage();
      showPage('wishlist-page');
    });
  }
  
  // Bottom navigation
  $$('.nav-item[data-page]').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.dataset.page;
      console.log('Bottom nav clicked:', page);
      
      if (page === 'cart') {
        loadCartPage();
        showPage('cart-page');
      } else if (page === 'wishlist') {
        loadWishlistPage();
        showPage('wishlist-page');
      } else if (page === 'home') {
        showPage('homepage');
      }
    });
  });
  
  // Breadcrumb navigation
  $$('.breadcrumb a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.target.dataset.page;
      console.log('Breadcrumb clicked:', page);
      if (page === 'home') {
        showPage('homepage');
      }
    });
  });
  
  // Product detail actions
  const addToCartBtn = $('#add-to-cart-product');
  const addToWishlistBtn = $('#add-to-wishlist-product');
  const stickyAddToCartBtn = $('#sticky-add-to-cart');
  
  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      if (!appState.currentProduct) return;
      
      const size = $('#size-select')?.value;
      const colorOption = $('.color-option.selected');
      const color = colorOption ? colorOption.dataset.color : (appState.currentProduct.colors ? appState.currentProduct.colors[0] : 'Default');
      const quantity = parseInt($('#quantity-select')?.value || 1);
      
      addToCart(appState.currentProduct.id, size || 'One Size', color, quantity);
    });
  }
  
  if (addToWishlistBtn) {
    addToWishlistBtn.addEventListener('click', () => {
      if (appState.currentProduct) {
        toggleWishlist(appState.currentProduct.id);
      }
    });
  }
  
  if (stickyAddToCartBtn) {
    stickyAddToCartBtn.addEventListener('click', () => {
      if (addToCartBtn) addToCartBtn.click();
    });
  }
  
  // Quantity selectors
  const qtyDecrease = $('#qty-decrease');
  const qtyIncrease = $('#qty-increase');
  const quantitySelect = $('#quantity-select');
  
  if (qtyDecrease && quantitySelect) {
    qtyDecrease.addEventListener('click', () => {
      if (parseInt(quantitySelect.value) > 1) {
        quantitySelect.value = parseInt(quantitySelect.value) - 1;
      }
    });
  }
  
  if (qtyIncrease && quantitySelect) {
    qtyIncrease.addEventListener('click', () => {
      if (parseInt(quantitySelect.value) < 10) {
        quantitySelect.value = parseInt(quantitySelect.value) + 1;
      }
    });
  }
  
  // Product tabs
  $$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tab = e.target.dataset.tab;
      
      $$('.tab-btn').forEach(b => b.classList.remove('active'));
      $$('.tab-content').forEach(c => c.classList.remove('active'));
      
      e.target.classList.add('active');
      const tabContent = $('#' + tab + '-tab');
      if (tabContent) tabContent.classList.add('active');
    });
  });
  
  // Cart page actions
  const continueShoppingBtn = $('#continue-shopping');
  const startShoppingBtn = $('#start-shopping');
  const checkoutBtn = $('#checkout-btn');
  const giftWrapCheckbox = $('#gift-wrap-checkbox');
  
  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener('click', () => showPage('homepage'));
  }
  if (startShoppingBtn) {
    startShoppingBtn.addEventListener('click', () => showPage('homepage'));
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      loadCheckoutPage();
      showPage('checkout-page');
    });
  }
  if (giftWrapCheckbox) {
    giftWrapCheckbox.addEventListener('change', updateCartSummary);
  }
  
  // Checkout navigation
  const nextToPaymentBtn = $('#next-to-payment');
  const nextToReviewBtn = $('#next-to-review');
  const backToAddressBtn = $('#back-to-address');
  const backToPaymentBtn = $('#back-to-payment');
  const placeOrderBtn = $('#place-order');
  
  if (nextToPaymentBtn) nextToPaymentBtn.addEventListener('click', nextCheckoutStep);
  if (nextToReviewBtn) nextToReviewBtn.addEventListener('click', nextCheckoutStep);
  if (backToAddressBtn) backToAddressBtn.addEventListener('click', prevCheckoutStep);
  if (backToPaymentBtn) backToPaymentBtn.addEventListener('click', prevCheckoutStep);
  if (placeOrderBtn) placeOrderBtn.addEventListener('click', placeOrder);
  
  // Modal close buttons
  $$('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal');
      if (modal) closeModal(modal.id);
    });
  });
  
  // Modal background clicks
  $$('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });
  
  // Size guide
  const sizeGuideBtn = $('.size-guide-btn');
  if (sizeGuideBtn) {
    sizeGuideBtn.addEventListener('click', () => showModal('size-guide-modal'));
  }
  
  // Floating offers
  const showOffersBtn = $('#show-offers');
  if (showOffersBtn) {
    showOffersBtn.addEventListener('click', () => showModal('offers-modal'));
  }
  
  // Apply coupon
  const applyCouponBtn = $('#apply-coupon');
  if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', () => {
      const couponInput = $('#coupon-input');
      if (!couponInput) return;
      
      const code = couponInput.value.toUpperCase();
      if (code === 'WINTER40' || code === 'NEWUSER') {
        showNotification('Coupon applied successfully!', 'success');
        updateCartSummary();
      } else {
        showNotification('Invalid coupon code', 'error');
      }
    });
  }
  
  // Mobile categories navigation
  const mobileCategoriesBtn = $('#mobile-categories');
  if (mobileCategoriesBtn) {
    mobileCategoriesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      // Show first category as example
      showCategory('men');
    });
  }
  
  console.log('App initialization complete');
});

// Make functions available globally for HTML onclick handlers
window.showPage = showPage;
window.showCategory = showCategory;
window.showProduct = showProduct;