// ================= RESTAURANT DATA =================

const restaurants = [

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
    }

];


// ================= PAGE SWITCHING =================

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

    window.scrollTo(0, 0);
}


function showDiscover() {

    hideAllPages();

    document.getElementById("discoverPage").style.display = "block";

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


// ================= RESTAURANT CARD =================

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
                    ?
                    `<div class="sponsored">
                        ✨ Sponsored
                    </div>`
                    :
                    ""
                }

                <button class="heart">
                    ♡
                </button>

            </div>


            <div class="restaurant-info">

                <div class="restaurant-title">

                    <h3>
                        ${restaurant.name}
                    </h3>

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


// ================= DISPLAY RESTAURANTS =================

function displayRestaurants(data) {

    const container =
        document.getElementById("discoverRestaurants");

    container.innerHTML = "";

    data.forEach(function(restaurant) {

        container.innerHTML +=
            restaurantCard(restaurant);

    });

    document.getElementById("resultCount").innerText =
        data.length + " places found";
}


function displayHomeRestaurants() {

    const container =
        document.getElementById("homeRestaurants");

    container.innerHTML = "";

    restaurants.forEach(function(restaurant) {

        container.innerHTML +=
            restaurantCard(restaurant);

    });

}


function displayDealRestaurants() {

    const container =
        document.getElementById("dealRestaurants");

    container.innerHTML = "";

    restaurants.slice(0, 3).forEach(function(restaurant) {

        container.innerHTML +=
            restaurantCard(restaurant);

    });

}


// ================= SEARCH =================

function filterRestaurants() {

    const search =
        document
        .getElementById("discoverSearch")
        .value
        .toLowerCase();


    const filtered =
        restaurants.filter(function(restaurant) {

            return (

                restaurant.name
                    .toLowerCase()
                    .includes(search)

                ||

                restaurant.category
                    .toLowerCase()
                    .includes(search)

                ||

                restaurant.menu.some(function(food) {

                    return food[0]
                        .toLowerCase()
                        .includes(search);

                })

            );

        });


    displayRestaurants(filtered);

}


function homeSearch() {

    const search =
        document
        .getElementById("homeSearch")
        .value;


    if (search.length > 0) {

        showDiscover();

        document
        .getElementById("discoverSearch")
        .value = search;

        filterRestaurants();

    }

}


function searchCategory(category) {

    showDiscover();

    document
    .getElementById("discoverSearch")
    .value = category;

    filterRestaurants();

}


// ================= RESTAURANT DETAILS =================

function openRestaurant(id) {

    const restaurant =
        restaurants.find(function(item) {

            return item.id === id;

        });


    hideAllPages();

    document
        .getElementById("restaurantPage")
        .style.display = "block";


    const container =
        document.getElementById("restaurantDetails");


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

                <h1>
                    ${restaurant.name}
                </h1>

                <p>
                    ${restaurant.description}
                </p>


                <div class="details-meta">

                    <span>
                        ⭐ ${restaurant.rating}
                    </span>

                    <span>
                        📍 ${restaurant.location}
                    </span>

                    <span>
                        ⏱ ${restaurant.time}
                    </span>

                </div>

            </div>

        </div>


        <div class="tabs">

            <button onclick="showMenuTab()">
                Menu
            </button>

            <button onclick="showReviews()">
                Reviews
            </button>

            <button onclick="showPhotos()">
                Photos
            </button>

            <button onclick="showOffers()">
                Offers
            </button>

        </div>


        <div id="restaurantTabContent">

            ${getMenuHTML(restaurant)}

        </div>

    `;


    window.scrollTo(0, 0);

}


// ================= MENU =================

function getMenuHTML(restaurant) {

    let html = `

        <div class="menu-list">

            <h2 style="margin-bottom:20px;">
                Popular Menu
            </h2>

    `;


    restaurant.menu.forEach(function(food, index) {

        html += `

            <div class="menu-item">

                <div class="food-icon">

                    ${index % 2 === 0 ? "🍽️" : "🥘"}

                </div>


                <div class="menu-item-info">

                    <h3>
                        ${food[0]}
                    </h3>

                    <span>
                        ⭐ ${food[2]}
                        · Student Favorite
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


// ================= RESTAURANT TABS =================

function showMenuTab() {

    const id =
        getCurrentRestaurant();

    const restaurant =
        restaurants.find(r => r.id === id);

    document.getElementById(
        "restaurantTabContent"
    ).innerHTML = getMenuHTML(restaurant);

}


function showReviews() {

    document.getElementById(
        "restaurantTabContent"
    ).innerHTML = `

        <div class="menu-list">

            <h2>
                Student Reviews
            </h2>


            <div class="menu-item">

                <div class="food-icon">
                    R
                </div>

                <div class="menu-item-info">

                    <h3>
                        Rahul
                    </h3>

                    <span>
                        ⭐⭐⭐⭐⭐
                    </span>

                    <p>
                        Great taste and good quantity!
                    </p>

                </div>

            </div>


            <div class="menu-item">

                <div class="food-icon">
                    S
                </div>

                <div class="menu-item-info">

                    <h3>
                        Simran
                    </h3>

                    <span>
                        ⭐⭐⭐⭐
                    </span>

                    <p>
                        Prices are student friendly.
                    </p>

                </div>

            </div>


            <div class="menu-item">

                <div class="food-icon">
                    A
                </div>

                <div class="menu-item-info">

                    <h3>
                        Aman
                    </h3>

                    <span>
                        ⭐⭐⭐⭐
                    </span>

                    <p>
                        Good option when you're in a hurry.
                    </p>

                </div>

            </div>

        </div>

    `;

}


function showPhotos() {

    document.getElementById(
        "restaurantTabContent"
    ).innerHTML = `

        <div style="
            text-align:center;
            background:white;
            padding:70px;
            border-radius:18px;
        ">

            <div style="font-size:60px;">
                📸
            </div>

            <h2>
                Student Food Photos
            </h2>

            <p style="color:#777;margin-top:10px;">
                Real food photographs will appear here.
            </p>

        </div>

    `;

}


function showOffers() {

    document.getElementById(
        "restaurantTabContent"
    ).innerHTML = `

        <div style="
            background:#fff0e8;
            padding:35px;
            border-radius:18px;
            max-width:700px;
        ">

            <h2>
                🎉 Student Special
            </h2>

            <p style="
                margin:10px 0;
                color:#666;
            ">

                Get 10% off on selected items.

            </p>

            <strong style="color:#ff5a1f;">

                FOODHUB10

            </strong>

        </div>

    `;

}


// This stores the currently opened restaurant

let currentRestaurantId = null;


function getCurrentRestaurant() {

    return currentRestaurantId;

}


// Override openRestaurant ID tracking

const originalOpenRestaurant = openRestaurant;

openRestaurant = function(id) {

    currentRestaurantId = id;

    originalOpenRestaurant(id);

};


// ================= RECOMMENDATION =================

let selectedBudget = "";

let selectedTime = "";

let selectedFood = "";


function selectOption(button, type) {

    const buttons =
        button.parentElement.querySelectorAll("button");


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

    let result;


    if (selectedFood.includes("Pizza")) {

        result = restaurants[2];

    }

    else if (selectedFood.includes("Chinese")) {

        result = restaurants[3];

    }

    else if (selectedFood.includes("Cafe")) {

        result = restaurants[0];

    }

    else {

        result = restaurants[1];

    }


    const container =
        document.getElementById(
            "recommendationResult"
        );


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

            <h2>
                ${result.name}
            </h2>

            <p>
                ${result.description}
            </p>

            <p style="margin-top:15px;">
                ⭐ ${result.rating}
                ·
                ⏱ ${result.time}
            </p>

            <button
                onclick="openRestaurant(${result.id})">

                View Menu →

            </button>

        </div>

    `;

}


// ================= INITIAL LOAD =================

displayHomeRestaurants();

showHome();
// ==========================================
// NEW RESTAURANTS - NEAR BLOCK 38
// ==========================================

restaurants.push(

    // 1. KATHI ROLLS

    {
        id: 5,
        name: "Kathi Rolls",
        category: "Rolls & Fast Food",
        location: "Near Block 38",
        rating: "New",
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


    // 2. SOUTH CITY CAFE

    {
        id: 6,
        name: "South City Cafe",
        category: "South Indian",
        location: "Near Block 38",
        rating: "New",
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

);


// ==========================================
// UPDATE HOME PAGE
// ==========================================

displayHomeRestaurants();


// ==========================================
// SEARCH BY LOCATION ALSO
// ==========================================

function filterRestaurants() {

    const search = document
        .getElementById("discoverSearch")
        .value.toLowerCase();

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