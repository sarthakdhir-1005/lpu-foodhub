// ==========================================
// LPU FOODHUB - COMPLETE JAVASCRIPT
// ==========================================


// ==========================================
// 1. ALL RESTAURANTS AND THEIR MENUS
// ==========================================

const restaurants = [

    // 1. CAMPUS CAFE
    {
        id: 1,
        name: "Campus Café",
        category: "Cafe",
        location: "Uni Mall",
        rating: 4.6,
        time: "8 min",
        image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800",
        description: "Coffee, snacks and quick bites for students.",
        sponsored: true,

        menu: [
            ["Cold Coffee", 89, 4.7],
            ["Veg Sandwich", 99, 4.5],
            ["Cheese Maggi", 79, 4.6],
            ["Masala Fries", 69, 4.4]
        ]
    },


    // 2. BURGER POINT
    {
        id: 2,
        name: "Burger Point",
        category: "Burger",
        location: "Block 32",
        rating: 4.5,
        time: "12 min",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
        description: "Loaded burgers, fries and refreshing drinks.",
        sponsored: false,

        menu: [
            ["Classic Burger", 129, 4.5],
            ["Cheese Burger", 149, 4.7],
            ["Crispy Chicken Burger", 169, 4.6],
            ["French Fries", 79, 4.4]
        ]
    },


    // 3. PIZZA HUB
    {
        id: 3,
        name: "Pizza Hub",
        category: "Pizza",
        location: "Food Court",
        rating: 4.4,
        time: "15 min",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
        description: "Fresh pizzas, garlic bread and cheesy sides.",
        sponsored: false,

        menu: [
            ["Margherita Pizza", 199, 4.5],
            ["Farmhouse Pizza", 249, 4.6],
            ["Paneer Pizza", 229, 4.4],
            ["Garlic Bread", 129, 4.5]
        ]
    },


    // 4. CHINESE CORNER
    {
        id: 4,
        name: "Chinese Corner",
        category: "Chinese",
        location: "Block 35",
        rating: 4.3,
        time: "10 min",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800",
        description: "Noodles, momos, fried rice and more.",
        sponsored: false,

        menu: [
            ["Veg Hakka Noodles", 119, 4.4],
            ["Veg Momos", 99, 4.5],
            ["Fried Rice", 109, 4.2],
            ["Chilli Paneer", 149, 4.4]
        ]
    },


    // 5. KATHI ROLLS
    {
        id: 5,
        name: "Kathi Rolls",
        category: "Rolls & Fast Food",
        location: "Near Block 38",
        rating: 4.5,
        time: "Nearby",
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800",
        description: "Delicious Veg, Paneer, Chaap and Cheese Rolls.",
        sponsored: false,

        menu: [
            ["Malai Mix Veg Roll", 80, "—"],
            ["Single Veg Roll", 60, "—"],
            ["Double Veg Roll", 90, "—"],
            ["Single Mix Veg Paneer Roll", 80, "—"],
            ["Double Mix Veg Paneer Roll", 100, "—"],

            ["Single Paneer Roll", 80, "—"],
            ["Double Paneer Roll", 100, "—"],
            ["Single Paneer Malai Tikka Roll", 90, "—"],
            ["Double Paneer Malai Tikka Roll", 110, "—"],
            ["Paneer Tikka Roll", 90, "—"],
            ["Double Paneer Tikka Roll", 110, "—"],

            ["Tawa Paneer Roll", 90, "—"],
            ["Double Tawa Paneer Roll", 110, "—"],
            ["Single Paneer Bhurji Roll", 90, "—"],
            ["Double Paneer Bhurji Roll", 110, "—"],
            ["Single Chilli Paneer Roll", 90, "—"],
            ["Double Chilli Paneer Roll", 110, "—"],

            ["Single Mint Malai Paneer", 90, "—"],
            ["Double Mint Malai Paneer", 110, "—"],
            ["Single Kali Mirchi Paneer", 90, "—"],
            ["Double Kali Mirchi Paneer", 110, "—"],
            ["Single Korma Malai Paneer", 90, "—"],
            ["Double Korma Malai Paneer", 110, "—"],
            ["Single Achari Paneer Roll", 90, "—"],
            ["Double Achari Paneer Roll", 110, "—"],

            ["Single Green Chilli Chaap Roll", 90, "—"],
            ["Double Green Chilli Chaap Roll", 110, "—"],
            ["Single Afghani Chaap Roll", 90, "—"],
            ["Double Afghani Chaap Roll", 110, "—"],
            ["Single Malai Chaap Roll", 90, "—"],
            ["Double Malai Chaap Roll", 110, "—"],
            ["Single Masala Chaap Roll", 90, "—"],
            ["Double Masala Chaap Roll", 110, "—"],
            ["Single Achari Chaap Roll", 90, "—"],
            ["Double Achari Chaap Roll", 110, "—"],
            ["Single Red Chilli Chaap Roll", 90, "—"],
            ["Double Red Chilli Chaap Roll", 110, "—"],
            ["Single Tandoori Chaap Roll", 100, "—"],
            ["Double Tandoori Chaap Roll", 110, "—"],

            ["Single Veg Noodles Roll", 70, "—"],
            ["Double Veg Noodles Roll", 90, "—"],

            ["Mix Veg Cheese Roll", 80, "—"],
            ["Paneer Cheese Roll", 90, "—"],
            ["Soya Chap Cheese Roll", 90, "—"],

            ["Mushroom Cheese Roll", 80, "—"],
            ["Single Korma Mushroom", 80, "—"],
            ["Double Korma Mushroom", 90, "—"]
        ]
    },


    // 6. SOUTH CITY CAFE
    {
        id: 6,
        name: "South City Cafe",
        category: "South Indian",
        location: "Near Block 38",
        rating: 4.6,
        time: "Nearby",
        image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=800",
        description: "Authentic South Indian food, Dosa, Idli and Uttapam.",
        sponsored: false,

        menu: [

            // DOSA
            ["Plain Dosa", 60, "—"],
            ["Paper Dosa", 60, "—"],
            ["Butter Dosa", 80, "—"],
            ["Masala Dosa", 80, "—"],
            ["Onion Dosa", 90, "—"],
            ["Ghee Masala Dosa", 90, "—"],
            ["Ghee Podi Plain Dosa", 100, "—"],
            ["Ghee Podi Masala Dosa", 100, "—"],
            ["Butter Masala Dosa", 120, "—"],
            ["Ghee Podi Paneer Dosa", 120, "—"],
            ["Mysore Masala Dosa", 120, "—"],
            ["Jini Dosa", 120, "—"],
            ["Kadhal Paneer Dosa", 130, "—"],
            ["Schezwan Cheese Paneer Dosa", 130, "—"],
            ["Cheese Chilli Paneer Dosa", 150, "—"],
            ["South City Special Dosa", 200, "—"],

            // IDLI
            ["Plain Idli (4 pcs)", 50, "—"],
            ["Thatte Idli", 60, "—"],
            ["Ghee Podi Idli (3 pcs)", 70, "—"],
            ["Fried Idli", 80, "—"],

            // UTTAPAM
            ["Onion Uttapam", 80, "—"],
            ["Veg Uttapam", 90, "—"],
            ["Ghee Podi Onion Uttapam", 100, "—"],
            ["Paneer Uttapam", 110, "—"],
            ["Cheese Uttapam", 120, "—"],
            ["Ghee Podi Paneer Uttapam", 130, "—"],

            // SNACKS
            ["Veg Omelette", 50, "—"],
            ["Poha", 50, "—"],
            ["Medhu Vada", 60, "—"],
            ["Dahi Vada (2 pcs)", 80, "—"],
            ["Idli & Vada Combo", 60, "—"],

            // DRINKS
            ["Sweet Lassi", 50, "—"],
            ["Salted Lassi", 50, "—"],
            ["Kesar Milk", 100, "—"],
            ["Chai", 25, "—"]
        ]
    }

];


// ==========================================
// ==========================================
// LPU FOODHUB - INTERACTIVE DEMO FEATURES
// ==========================================

const STORAGE_KEYS = {
    cart: "lpuFoodHubCart",
    favorites: "lpuFoodHubFavorites",
    reviews: "lpuFoodHubReviews",
    order: "lpuFoodHubLatestOrder"
};

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}
function saveStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.warn("Local storage is unavailable", error); }
}
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}

let cart = readStorage(STORAGE_KEYS.cart, []);
let favoriteRestaurants = new Set(readStorage(STORAGE_KEYS.favorites, []));
let savedReviews = readStorage(STORAGE_KEYS.reviews, {});
let latestOrder = readStorage(STORAGE_KEYS.order, null);
let currentRestaurantId = null;
let selectedBudget = "";
let selectedTime = "";
let selectedFood = "";
let activeDiscoverFilter = "All";

function getRestaurant(id) { return restaurants.find(r => r.id === Number(id)); }
function hideAllPages() {
    ["homePage", "discoverPage", "restaurantPage", "recommendationPage", "dealsPage", "cartPage", "favoritesPage"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });
}
function showPage(id) {
    hideAllPages();
    const page = document.getElementById(id);
    if (page) page.style.display = "block";
    window.scrollTo(0, 0);
}
function showHome() { showPage("homePage"); displayHomeRestaurants(); }
function showDiscover() {
    showPage("discoverPage");
    const search = document.getElementById("discoverSearch");
    if (search) search.value = "";
    activeDiscoverFilter = "All";
    displayRestaurants(restaurants);
}
function showRecommendation() { showPage("recommendationPage"); }
function showDeals() { showPage("dealsPage"); displayDealRestaurants(); }
function showCart() { showPage("cartPage"); renderCart(); }
function showFavorites() { showPage("favoritesPage"); renderFavorites(); }

function restaurantCard(restaurant) {
    const isFavorite = favoriteRestaurants.has(restaurant.id);
    return `
        <div class="restaurant-card">
            <div class="restaurant-image">
                <img src="${restaurant.image}" alt="${escapeHTML(restaurant.name)}" loading="lazy">
                ${restaurant.sponsored ? '<div class="sponsored">✨ Sponsored</div>' : ""}
                <button class="heart ${isFavorite ? "is-favorite" : ""}" type="button" aria-label="Save restaurant" onclick="toggleFavorite(event, ${restaurant.id})">${isFavorite ? "♥" : "♡"}</button>
            </div>
            <div class="restaurant-info">
                <div class="restaurant-title"><h3>${escapeHTML(restaurant.name)}</h3><span class="rating">⭐ ${restaurant.rating}</span></div>
                <p>${escapeHTML(restaurant.category)} · ${escapeHTML(restaurant.location)}</p>
                <div class="restaurant-bottom"><span>⏱ ${escapeHTML(restaurant.time)}</span><button class="view-menu" onclick="openRestaurant(${restaurant.id})">View Menu →</button></div>
            </div>
        </div>`;
}
function displayRestaurants(data) {
    const container = document.getElementById("discoverRestaurants");
    if (!container) return;
    container.innerHTML = data.length ? data.map(restaurantCard).join("") : '<div class="empty-state"><h2>😕 No restaurants found</h2><p>Try another food, restaurant or budget.</p></div>';
    const count = document.getElementById("resultCount");
    if (count) count.innerText = `${data.length} places found`;
}
function displayHomeRestaurants() {
    const container = document.getElementById("homeRestaurants");
    if (container) container.innerHTML = restaurants.map(restaurantCard).join("");
}
function displayDealRestaurants() {
    const container = document.getElementById("dealRestaurants");
    if (container) container.innerHTML = restaurants.slice(0, 3).map(restaurantCard).join("");
}
function filterRestaurants() {
    const search = (document.getElementById("discoverSearch")?.value || "").toLowerCase().trim();
    let filtered = restaurants.filter(r => r.name.toLowerCase().includes(search) || r.category.toLowerCase().includes(search) || r.location.toLowerCase().includes(search) || r.menu.some(food => food[0].toLowerCase().includes(search)));
    filtered = applyDiscoverFilter(filtered, activeDiscoverFilter);
    displayRestaurants(filtered);
}
function applyDiscoverFilter(data, filter) {
    if (filter === "Under ₹100") return data.filter(r => r.menu.some(food => food[1] < 100));
    if (filter.includes("4.0")) return data.filter(r => Number(r.rating) >= 4);
    if (filter === "Nearby") return data.filter(r => r.location.toLowerCase().includes("block 38"));
    if (filter === "Under ₹150") return data.filter(r => r.menu.some(food => food[1] <= 150));
    return data;
}
function homeSearch() {
    const search = document.getElementById("homeSearch")?.value || "";
    showPage("discoverPage");
    document.getElementById("discoverSearch").value = search;
    activeDiscoverFilter = "All";
    filterRestaurants();
}
function searchCategory(category) {
    showPage("discoverPage");
    document.getElementById("discoverSearch").value = category;
    activeDiscoverFilter = "All";
    filterRestaurants();
}
function setupFilters() {
    document.querySelectorAll(".filters button").forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.innerText.trim();
            if (filter === "Open Now") {
                alert("Outlet opening hours are not connected in this demo yet.");
                return;
            }
            activeDiscoverFilter = filter;
            filterRestaurants();
        });
    });
}

// Favorites / wishlist
function toggleFavorite(event, id) {
    event?.stopPropagation();
    if (favoriteRestaurants.has(id)) favoriteRestaurants.delete(id);
    else favoriteRestaurants.add(id);
    saveStorage(STORAGE_KEYS.favorites, [...favoriteRestaurants]);
    displayHomeRestaurants();
    if (document.getElementById("discoverPage")?.style.display !== "none") filterRestaurants();
    if (document.getElementById("favoritesPage")?.style.display !== "none") renderFavorites();
}
function renderFavorites() {
    const container = document.getElementById("favoriteRestaurants");
    if (!container) return;
    const saved = restaurants.filter(r => favoriteRestaurants.has(r.id));
    container.innerHTML = saved.length ? saved.map(restaurantCard).join("") : '<div class="empty-state"><h2>No saved restaurants yet</h2><p>Tap the ♡ on a restaurant card to save it here.</p><button class="primary-action" onclick="showDiscover()">Explore restaurants</button></div>';
}

// Restaurant menu + cart actions
function openRestaurant(id) {
    const restaurant = getRestaurant(id);
    if (!restaurant) return;
    currentRestaurantId = restaurant.id;
    showPage("restaurantPage");
    const container = document.getElementById("restaurantDetails");
    container.innerHTML = `
        <div class="restaurant-hero"><img src="${restaurant.image}" alt="${escapeHTML(restaurant.name)}"><div class="restaurant-description"><small style="color:#ff5a1f">${escapeHTML(restaurant.category)}</small><h1>${escapeHTML(restaurant.name)}</h1><p>${escapeHTML(restaurant.description)}</p><div class="details-meta"><span>⭐ ${restaurant.rating}</span><span>📍 ${escapeHTML(restaurant.location)}</span><span>⏱ ${escapeHTML(restaurant.time)}</span></div></div></div>
        <div class="tabs"><button onclick="showMenuTab()">Menu</button><button onclick="showReviews()">Reviews</button><button onclick="showPhotos()">Photos</button><button onclick="showOffers()">Offers</button></div>
        <div id="restaurantTabContent">${getMenuHTML(restaurant)}</div>`;
}
function getMenuHTML(restaurant) {
    return `<div class="menu-list"><h2 style="margin-bottom:20px">Complete Food Menu</h2><p style="color:#777;margin-bottom:20px">${restaurant.menu.length} food items available</p>${restaurant.menu.map((food, index) => `
        <div class="menu-item"><div class="food-icon">${index % 2 === 0 ? "🍽️" : "🥘"}</div><div class="menu-item-info"><h3>${escapeHTML(food[0])}</h3><span>${food[2] && food[2] !== "—" ? "⭐ " + food[2] : "Student Menu"}</span></div><strong class="menu-price">₹${food[1]}</strong><button class="add-cart-btn" onclick="addToCart(${restaurant.id}, ${index})">＋ Add</button></div>`).join("")}</div>`;
}
function showMenuTab() { const r = getRestaurant(currentRestaurantId); if (r) document.getElementById("restaurantTabContent").innerHTML = getMenuHTML(r); }
function cartItemKey(restaurantId, menuIndex) { return `${restaurantId}_${menuIndex}`; }
function addToCart(restaurantId, menuIndex) {
    const restaurant = getRestaurant(restaurantId);
    const food = restaurant?.menu[menuIndex];
    if (!restaurant || !food) return;
    const key = cartItemKey(restaurantId, menuIndex);
    const existing = cart.find(item => item.key === key);
    if (existing) existing.quantity += 1;
    else cart.push({ key, restaurantId, menuIndex, name: food[0], price: food[1], restaurantName: restaurant.name, quantity: 1 });
    saveStorage(STORAGE_KEYS.cart, cart);
    updateCartCount();
    showToast(`${food[0]} added to cart`);
}
function changeQuantity(key, change) {
    const item = cart.find(entry => entry.key === key);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) cart = cart.filter(entry => entry.key !== key);
    saveStorage(STORAGE_KEYS.cart, cart);
    renderCart(); updateCartCount();
}
function removeCartItem(key) {
    cart = cart.filter(item => item.key !== key);
    saveStorage(STORAGE_KEYS.cart, cart);
    renderCart(); updateCartCount();
}
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const el = document.getElementById("cartCount");
    if (el) el.innerText = count;
}
function renderCart() {
    const container = document.getElementById("cartContent");
    if (!container) return;
    if (!cart.length) {
        container.innerHTML = '<div class="empty-state cart-empty"><div style="font-size:54px">🛒</div><h2>Your cart is empty</h2><p>Add something delicious from the campus menu.</p><button class="primary-action" onclick="showDiscover()">Browse food</button></div>';
        return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    container.innerHTML = `<div class="cart-items">${cart.map(item => `<div class="cart-row"><div><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.restaurantName)} · ₹${item.price} each</p></div><div class="quantity-control"><button onclick="changeQuantity('${item.key}', -1)">−</button><strong>${item.quantity}</strong><button onclick="changeQuantity('${item.key}', 1)">＋</button></div><strong>₹${item.price * item.quantity}</strong><button class="remove-item" onclick="removeCartItem('${item.key}')">Remove</button></div>`).join("")}</div><aside class="cart-summary"><h2>Bill Summary</h2><div><span>Items (${cart.reduce((n,i)=>n+i.quantity,0)})</span><strong>₹${total}</strong></div><div><span>Delivery fee</span><strong>₹0</strong></div><hr><div class="cart-total"><span>Total</span><strong>₹${total}</strong></div><button class="primary-action" onclick="placeDemoOrder()">Place Demo Order</button><p class="demo-note">Demo only — no payment will be collected.</p></aside>`;
}
function placeDemoOrder() {
    if (!cart.length) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    latestOrder = { id: "FH" + Date.now().toString().slice(-7), items: cart.map(item => ({...item})), total, status: 0, createdAt: new Date().toLocaleString() };
    saveStorage(STORAGE_KEYS.order, latestOrder);
    cart = []; saveStorage(STORAGE_KEYS.cart, cart); updateCartCount();
    renderCart(); renderOrderTracking();
    showToast("Demo order placed successfully!");
}
function renderOrderTracking() {
    const box = document.getElementById("orderTracking");
    if (!box || !latestOrder) return;
    const steps = ["Order placed", "Preparing", "Ready for pickup", "Completed"];
    box.style.display = "block";
    box.innerHTML = `<h2>Order tracking</h2><p class="order-id">Order #${latestOrder.id} · ${latestOrder.createdAt}</p><div class="tracking-steps">${steps.map((step, i) => `<div class="tracking-step ${i <= latestOrder.status ? "done" : ""}"><span>${i < latestOrder.status ? "✓" : i + 1}</span><strong>${step}</strong></div>`).join("")}</div><p class="demo-note">This is a simulated order status for your project demo.</p>${latestOrder.status < 3 ? `<button class="primary-action" onclick="advanceOrderStatus()">Update demo status →</button>` : "<strong class='completed-label'>Order completed ✓</strong>"}`;
}
function advanceOrderStatus() {
    if (!latestOrder || latestOrder.status >= 3) return;
    latestOrder.status += 1;
    saveStorage(STORAGE_KEYS.order, latestOrder);
    renderOrderTracking();
}

// Student review demo (saved in this browser)
function showReviews() {
    const reviews = savedReviews[currentRestaurantId] || [];
    document.getElementById("restaurantTabContent").innerHTML = `<div class="menu-list"><h2>Student Reviews</h2><form class="review-form" onsubmit="submitReview(event)"><label>Your name</label><input id="reviewName" maxlength="35" required placeholder="Enter your name"><label>Rating</label><select id="reviewRating"><option value="5">⭐⭐⭐⭐⭐ (5)</option><option value="4">⭐⭐⭐⭐ (4)</option><option value="3">⭐⭐⭐ (3)</option><option value="2">⭐⭐ (2)</option><option value="1">⭐ (1)</option></select><label>Your review</label><textarea id="reviewText" maxlength="250" required placeholder="Share your experience..."></textarea><button class="primary-action" type="submit">Submit review</button></form><div class="review-list">${reviews.length ? reviews.map(r => `<div class="menu-item"><div class="food-icon">${escapeHTML(r.name.charAt(0).toUpperCase())}</div><div class="menu-item-info"><h3>${escapeHTML(r.name)}</h3><span>${"⭐".repeat(r.rating)}</span><p>${escapeHTML(r.text)}</p></div></div>`).join("") : "<p>No student reviews yet. Be the first to review!</p>"}</div></div>`;
}
function submitReview(event) {
    event.preventDefault();
    const review = { name: document.getElementById("reviewName").value.trim(), rating: Number(document.getElementById("reviewRating").value), text: document.getElementById("reviewText").value.trim() };
    if (!review.name || !review.text) return;
    savedReviews[currentRestaurantId] = savedReviews[currentRestaurantId] || [];
    savedReviews[currentRestaurantId].unshift(review);
    saveStorage(STORAGE_KEYS.reviews, savedReviews);
    showReviews(); showToast("Thanks! Your review was saved.");
}
function showPhotos() {
    document.getElementById("restaurantTabContent").innerHTML = '<div class="empty-state"><div style="font-size:54px">📸</div><h2>Student Food Photos</h2><p>Real food photographs will appear here in a future version.</p></div>';
}
function showOffers() {
    document.getElementById("restaurantTabContent").innerHTML = '<div class="offer-panel"><h2>🎉 Student Special</h2><p>Get 10% off on selected items.</p><strong>FOODHUB10</strong></div>';
}

// Working food recommendation: budget + time + food type + actual menu items
function selectOption(button, type) {
    button.parentElement.querySelectorAll("button").forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    if (type === "budget") selectedBudget = button.innerText;
    if (type === "time") selectedTime = button.innerText;
    if (type === "food") selectedFood = button.innerText;
}
function getRecommendation() {
    if (!selectedBudget || !selectedTime || !selectedFood) {
        alert("Please select your budget, time and food preference!"); return;
    }
    const budget = selectedBudget.includes("100") ? 100 : selectedBudget.includes("200") ? 200 : Infinity;
    const maxTime = selectedTime.includes("10") ? 10 : selectedTime.includes("20") ? 20 : Infinity;
    const preference = selectedFood.replace(/^[^\w]+/, "").trim().toLowerCase();
    const matchesPreference = r => {
        const text = `${r.category} ${r.name}`.toLowerCase();
        if (preference.includes("burger")) return text.includes("burger");
        if (preference.includes("pizza")) return text.includes("pizza");
        if (preference.includes("chinese")) return text.includes("chinese");
        if (preference.includes("cafe")) return text.includes("cafe");
        if (preference.includes("south")) return text.includes("south indian") || text.includes("south city");
        if (preference.includes("roll")) return text.includes("roll");
        if (preference.includes("anything")) return true;
        return true;
    };
    const candidates = restaurants.flatMap(r => r.menu.map((food, index) => ({ restaurant: r, food, index })));
    let results = candidates.filter(x => x.food[1] <= budget && matchesPreference(x.restaurant));
    if (Number.isFinite(maxTime)) results = results.filter(x => {
        const minutes = parseInt(x.restaurant.time, 10);
        return Number.isNaN(minutes) || minutes <= maxTime;
    });
    if (!results.length) results = candidates.filter(x => x.food[1] <= budget && matchesPreference(x.restaurant));
    if (!results.length) results = candidates.filter(x => x.food[1] <= budget);
    if (!results.length) results = candidates;
    // Prefer the highest restaurant rating, then the lowest-priced item within the chosen budget.
    results.sort((a, b) => Number(b.restaurant.rating) - Number(a.restaurant.rating) || a.food[1] - b.food[1]);
    const pick = results[0];
    const container = document.getElementById("recommendationResult");
    container.style.display = "grid";
    container.innerHTML = `<img src="${pick.restaurant.image}" alt="${escapeHTML(pick.restaurant.name)}"><div class="recommendation-info"><small style="color:#ff9a70">🎯 OUR RECOMMENDATION</small><h2>${escapeHTML(pick.food[0])}</h2><p>From ${escapeHTML(pick.restaurant.name)} · ${escapeHTML(pick.restaurant.location)}</p><p style="margin-top:12px">⭐ ${pick.restaurant.rating} · ⏱ ${escapeHTML(pick.restaurant.time)}</p><h3 style="margin-top:12px">₹${pick.food[1]}</h3><button onclick="openRestaurant(${pick.restaurant.id})">View Menu →</button><button class="recommend-add-btn" onclick="addToCart(${pick.restaurant.id}, ${pick.index})">＋ Add to Cart</button></div>`;
}
function showToast(message) {
    let toast = document.getElementById("foodhubToast");
    if (!toast) { toast = document.createElement("div"); toast.id = "foodhubToast"; toast.className = "foodhub-toast"; document.body.appendChild(toast); }
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

// Initial render
function initializeFoodHub() {
    displayHomeRestaurants();
    displayRestaurants(restaurants);
    displayDealRestaurants();
    setupFilters();
    updateCartCount();
    if (latestOrder) renderOrderTracking();
    showHome();
}
document.addEventListener("DOMContentLoaded", initializeFoodHub);