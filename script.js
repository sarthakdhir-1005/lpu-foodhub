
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
// 2. PAGE SWITCHING
// ==========================================

function hideAllPages() {

    document.getElementById("homePage").style.display = "none";
    document.getElementById("discoverPage").style.display = "none";
    document.getElementById("restaurantPage").style.display = "none";
    document.getElementById("recommendationPage").style.display = "none";
    document.getElementById("dealsPage").style.display = "none";

}


function showHome() {

    hideAllPages();

    document.getElementById("homePage").style.display = "block";

    displayHomeRestaurants();

    window.scrollTo(0, 0);

}


function showDiscover() {

    hideAllPages();

    document.getElementById("discoverPage").style.display = "block";

    document.getElementById("discoverSearch").value = "";

    displayRestaurants(restaurants);

    window.scrollTo(0, 0);

}


function showRecommendation() {

    hideAllPages();

    document.getElementById("recommendationPage").style.display = "block";

    window.scrollTo(0, 0);

}


function showDeals() {

    hideAllPages();

    document.getElementById("dealsPage").style.display = "block";

    displayDealRestaurants();

    window.scrollTo(0, 0);

}


// ==========================================
// 3. RESTAURANT CARDS
// ==========================================

function restaurantCard(restaurant) {

    return `

        <div class="restaurant-card">

            <div class="restaurant-image">

                <img
                    src="${restaurant.image}"
                    alt="${restaurant.name}"
                >

                ${
                    restaurant.sponsored
                    ? `<div class="sponsored">✨ Sponsored</div>`
                    : ""
                }

                <button class="heart" type="button"
                    onclick="toggleFavorite(event, ${restaurant.id})">
                    ♡
                </button>

            </div>


            <div class="restaurant-info">

                <div class="restaurant-title">

                    <h3>${restaurant.name}</h3>

                    <span class="rating">
                        ⭐ ${restaurant.rating}
                    </span>

                </div>


                <p>
                    ${restaurant.category}
                    ·
                    ${restaurant.location}
                </p>


                <div class="restaurant-bottom">

                    <span>
                        ⏱ ${restaurant.time}
                    </span>

                    <button
                        class="view-menu"
                        onclick="openRestaurant(${restaurant.id})">

                        View Menu →

                    </button>

                </div>

            </div>

        </div>

    `;

}


// ==========================================
// 4. DISPLAY RESTAURANTS
// ==========================================

function displayRestaurants(data) {

    const container = document.getElementById("discoverRestaurants");

    container.innerHTML = "";

    if (data.length === 0) {

        container.innerHTML = `
            <div style="padding:30px;text-align:center;">
                <h2>😕 No restaurants found</h2>
                <p>Try searching for another food or restaurant.</p>
            </div>
        `;

    } else {

        data.forEach(function(restaurant) {

            container.innerHTML += restaurantCard(restaurant);

        });

    }

    document.getElementById("resultCount").innerText =
        data.length + " places found";

}


function displayHomeRestaurants() {

    const container = document.getElementById("homeRestaurants");

    container.innerHTML = "";

    restaurants.forEach(function(restaurant) {

        container.innerHTML += restaurantCard(restaurant);

    });

}


function displayDealRestaurants() {

    const container = document.getElementById("dealRestaurants");

    container.innerHTML = "";

    restaurants.slice(0, 3).forEach(function(restaurant) {

        container.innerHTML += restaurantCard(restaurant);

    });

}


// ==========================================
// 5. SEARCH RESTAURANTS AND FOOD
// ==========================================

function filterRestaurants() {

    const search = document
        .getElementById("discoverSearch")
        .value
        .toLowerCase()
        .trim();

    const filtered = restaurants.filter(function(restaurant) {

        return (

            restaurant.name.toLowerCase().includes(search) ||

            restaurant.category.toLowerCase().includes(search) ||

            restaurant.location.toLowerCase().includes(search) ||

            restaurant.menu.some(function(food) {

                return food[0].toLowerCase().includes(search);

            })

        );

    });

    displayRestaurants(filtered);

}


function homeSearch() {

    const search = document.getElementById("homeSearch").value;

    hideAllPages();

    document.getElementById("discoverPage").style.display = "block";

    document.getElementById("discoverSearch").value = search;

    filterRestaurants();

}


function searchCategory(category) {

    hideAllPages();

    document.getElementById("discoverPage").style.display = "block";

    document.getElementById("discoverSearch").value = category;

    filterRestaurants();

    window.scrollTo(0, 0);

}


// ==========================================
// 6. FAVORITE RESTAURANTS
// ==========================================

const favoriteRestaurants = new Set();

function toggleFavorite(event, id) {

    event.stopPropagation();

    const button = event.currentTarget;

    if (favoriteRestaurants.has(id)) {

        favoriteRestaurants.delete(id);

        button.innerText = "♡";

    } else {

        favoriteRestaurants.add(id);

        button.innerText = "♥";

    }

}


// ==========================================
// 7. OPEN RESTAURANT DETAILS
// ==========================================

let currentRestaurantId = null;


function openRestaurant(id) {

    const restaurant = restaurants.find(function(item) {

        return item.id === id;

    });

    if (!restaurant) return;

    currentRestaurantId = id;

    hideAllPages();

    document.getElementById("restaurantPage").style.display = "block";

    const container = document.getElementById("restaurantDetails");

    container.innerHTML = `

        <div class="restaurant-hero">

            <img
                src="${restaurant.image}"
                alt="${restaurant.name}"
            >

            <div class="restaurant-description">

                <small style="color:#ff5a1f;">
                    ${restaurant.category}
                </small>

                <h1>${restaurant.name}</h1>

                <p>${restaurant.description}</p>

                <div class="details-meta">

                    <span>⭐ ${restaurant.rating}</span>

                    <span>📍 ${restaurant.location}</span>

                    <span>⏱ ${restaurant.time}</span>

                </div>

            </div>

        </div>


        <div class="tabs">

            <button onclick="showMenuTab()">Menu</button>

            <button onclick="showReviews()">Reviews</button>

            <button onclick="showPhotos()">Photos</button>

            <button onclick="showOffers()">Offers</button>

        </div>


        <div id="restaurantTabContent">

            ${getMenuHTML(restaurant)}

        </div>

    `;

    window.scrollTo(0, 0);

}


// ==========================================
// 8. RESTAURANT MENU
// ==========================================

function getMenuHTML(restaurant) {

    let html = `

        <div class="menu-list">

            <h2 style="margin-bottom:20px;">
                Complete Food Menu
            </h2>

            <p style="color:#777;margin-bottom:20px;">
                ${restaurant.menu.length} food items available
            </p>

    `;

    restaurant.menu.forEach(function(food, index) {

        const rating = food[2] || "—";

        html += `

            <div class="menu-item">

                <div class="food-icon">

                    ${index % 2 === 0 ? "🍽️" : "🥘"}

                </div>

                <div class="menu-item-info">

                    <h3>${food[0]}</h3>

                    <span>
                        ${rating !== "—" ? "⭐ " + rating : "Student Menu"}
                    </span>

                </div>

                <strong class="menu-price">
                    ₹${food[1]}
                </strong>

            </div>

        `;

    });

    html += `</div>`;

    return html;

}


// ==========================================
// 9. RESTAURANT TABS
// ==========================================

function showMenuTab() {

    const restaurant = restaurants.find(function(r) {

        return r.id === currentRestaurantId;

    });

    if (!restaurant) return;

    document.getElementById("restaurantTabContent").innerHTML =
        getMenuHTML(restaurant);

}


function showReviews() {

    document.getElementById("restaurantTabContent").innerHTML = `

        <div class="menu-list">

            <h2>Student Reviews</h2>

            <div class="menu-item">

                <div class="food-icon">R</div>

                <div class="menu-item-info">

                    <h3>Rahul</h3>

                    <span>⭐⭐⭐⭐⭐</span>

                    <p>Great taste and good quantity!</p>

                </div>

            </div>


            <div class="menu-item">

                <div class="food-icon">S</div>

                <div class="menu-item-info">

                    <h3>Simran</h3>

                    <span>⭐⭐⭐⭐</span>

                    <p>Prices are student friendly.</p>

                </div>

            </div>


            <div class="menu-item">

                <div class="food-icon">A</div>

                <div class="menu-item-info">

                    <h3>Aman</h3>

                    <span>⭐⭐⭐⭐</span>

                    <p>Good option when you're in a hurry.</p>

                </div>

            </div>

        </div>

    `;

}


function showPhotos() {

    document.getElementById("restaurantTabContent").innerHTML = `

        <div style="
            text-align:center;
            background:white;
            padding:70px;
            border-radius:18px;
        ">

            <div style="font-size:60px;">📸</div>

            <h2>Student Food Photos</h2>

            <p style="color:#777;margin-top:10px;">
                Real food photographs will appear here.
            </p>

        </div>

    `;

}


function showOffers() {

    document.getElementById("restaurantTabContent").innerHTML = `

        <div style="
            background:#fff0e8;
            padding:35px;
            border-radius:18px;
            max-width:700px;
        ">

            <h2>🎉 Student Special</h2>

            <p style="margin:10px 0;color:#666;">
                Get 10% off on selected items.
            </p>

            <strong style="color:#ff5a1f;">
                FOODHUB10
            </strong>

        </div>

    `;

}


// ==========================================
// 10. FOOD RECOMMENDATION SYSTEM
// ==========================================

let selectedBudget = "";
let selectedTime = "";
let selectedFood = "";


function selectOption(button, type) {

    const buttons = button.parentElement.querySelectorAll("button");

    buttons.forEach(function(btn) {

        btn.classList.remove("selected");

    });

    button.classList.add("selected");

    if (type === "budget") {

        selectedBudget = button.innerText;

    }

    if (type === "time") {

        selectedTime = button.innerText;

    }

    if (type === "food") {

        selectedFood = button.innerText;

    }

}


function getRecommendation() {

    if (!selectedBudget || !selectedTime || !selectedFood) {

        alert("Please select your budget, time and food preference!");

        return;

    }

    const budget = selectedBudget.includes("100")
        ? 100
        : selectedBudget.includes("200")
        ? 200
        : 999999;

    const foodPreference = selectedFood
        .replace(/^[^\w]+/, "")
        .trim()
        .toLowerCase();

    let matchingRestaurants = restaurants.filter(function(restaurant) {

        const category = restaurant.category.toLowerCase();

        const name = restaurant.name.toLowerCase();

        if (foodPreference.includes("burger")) {
            return category.includes("burger");
        }

        if (foodPreference.includes("pizza")) {
            return category.includes("pizza");
        }

        if (foodPreference.includes("chinese")) {
            return category.includes("chinese");
        }

        if (foodPreference.includes("cafe")) {
            return category.includes("cafe") || name.includes("cafe");
        }

        return true;

    });

    let suitable = matchingRestaurants.filter(function(restaurant) {

        return restaurant.menu.some(function(food) {

            return food[1] <= budget;

        });

    });

    if (suitable.length === 0) {

        suitable = matchingRestaurants;

    }

    if (suitable.length === 0) {

        suitable = restaurants;

    }

    const result = suitable[0];

    const suitableFood = result.menu.find(function(food) {

        return food[1] <= budget;

    });

    const container = document.getElementById("recommendationResult");

    container.style.display = "grid";

    container.innerHTML = `

        <img
            src="${result.image}"
            alt="${result.name}"
        >

        <div class="recommendation-info">

            <small style="color:#ff9a70;">
                🎯 OUR RECOMMENDATION
            </small>

            <h2>${result.name}</h2>

            <p>${result.description}</p>

            <p style="margin-top:15px;">
                ⭐ ${result.rating}
                ·
                ⏱ ${result.time}
            </p>

            ${
                suitableFood
                ? `<h3 style="margin-top:12px;">
                    Try: ${suitableFood[0]} – ₹${suitableFood[1]}
                   </h3>`
                : ""
            }

            <button onclick="openRestaurant(${result.id})">
                View Menu →
            </button>

        </div>

    `;

}


// ==========================================
// 11. DISCOVER FILTER BUTTONS
// ==========================================

function setupFilters() {

    const filterButtons = document.querySelectorAll(".filters button");

    filterButtons.forEach(function(button) {

        button.onclick = function() {

            const filter = button.innerText.trim();

            let filtered = restaurants;

            if (filter === "Under ₹100") {

                filtered = restaurants.filter(function(restaurant) {

                    return restaurant.menu.some(function(food) {

                        return food[1] < 100;

                    });

                });

            }

            else if (filter.includes("4.0")) {

                filtered = restaurants.filter(function(restaurant) {

                    return typeof restaurant.rating === "number"
                        && restaurant.rating >= 4.0;

                });

            }

            else if (filter === "Nearby") {

                filtered = restaurants.filter(function(restaurant) {

                    return restaurant.location.toLowerCase().includes("block 38");

                });

            }

            else if (filter === "All") {

                filtered = restaurants;

            }

            else if (filter === "Open Now") {

                alert("Outlet opening hours are not available yet.");

                return;

            }

            displayRestaurants(filtered);

        };

    });

}


// ==========================================
// 12. INITIAL WEBSITE LOAD
// ==========================================

displayHomeRestaurants();

displayRestaurants(restaurants);

displayDealRestaurants();

setupFilters();

showHome();


// ==========================================
// LPU FOODHUB JAVASCRIPT COMPLETE
// ==========================================
