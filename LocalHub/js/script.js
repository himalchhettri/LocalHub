document.documentElement.classList.add("js-enabled");




const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}





function getFavourites() {
    return JSON.parse(
        localStorage.getItem("localhubFavourites") || "[]"
    );
}

function toggleFavourite(id) {
    let favourites = getFavourites();

    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem(
        "localhubFavourites",
        JSON.stringify(favourites)
    );

    updateFavouriteButtons();
}

function updateFavouriteButtons() {
    const favourites = getFavourites();

    document.querySelectorAll(".favourite-btn").forEach(button => {
        const id = Number(button.dataset.id);
        const saved = favourites.includes(id);

        button.classList.toggle("active", saved);
        button.textContent = saved ? "♥" : "♡";

        button.setAttribute("aria-pressed", saved);
        button.setAttribute(
            "aria-label",
            saved ? "Remove from favourites" : "Add to favourites"
        );
    });
}





function getCategoryName(category) {
    const categories = {
        Restaurants: "Restaurants",
        Cafes: "Cafes",
        Shopping: "Shopping",
        Health: "Health & Wellness",
        Services: "Home Services",
        Fitness: "Fitness"
    };

    return categories[category] || category;
}





function createBusinessCard(business) {
    const saved = getFavourites().includes(business.id);

    return `
        <article class="business-card">

            <div class="business-image">
                <img src="${business.image}"
                    alt="${business.image.endsWith("placeholder.svg") ? "Image unavailable" : "Illustrative photograph of " + getCategoryName(business.category)}"
                    loading="lazy"
                    onerror="this.onerror=null; this.src='images/placeholder.svg'; this.alt='Image unavailable'">
            </div>

            <div class="business-content">

                <span class="business-category">
                    ${getCategoryName(business.category)}
                </span>

                <h3>${business.name}</h3>

                <p>📍 ${business.suburb}, Kathmandu</p>

                <div class="business-rating">
                    ★ ${business.rating.toFixed(1)} (Sample rating)
                </div>

                <p>${business.description}</p>

                <div class="card-actions">

                    <a href="business.html?id=${business.id}"
                        class="btn">
                        View Details
                    </a>

                    <button
                        type="button"
                        class="favourite-btn ${saved ? "active" : ""}"
                        data-id="${business.id}"
                        aria-label="${saved ? "Remove from favourites" : "Add to favourites"}"
                        aria-pressed="${saved}">
                        ${saved ? "♥" : "♡"}
                    </button>

                </div>

            </div>

        </article>
    `;
}






function displayFeaturedBusinesses() {
    const container = document.getElementById(
        "featured-businesses"
    );

    if (!container) return;

    const featured = businesses.filter(
        business => business.featured
    );

    container.innerHTML = featured
        .map(createBusinessCard)
        .join("");
}






document.addEventListener("click", function (event) {
    const button = event.target.closest(".favourite-btn");

    if (button) {
        const id = Number(button.dataset.id);
        toggleFavourite(id);
    }
});







displayFeaturedBusinesses();
updateFavouriteButtons();







function initialiseDirectory() {

    const directory = document.getElementById("directory-businesses");

    if (!directory) return;

    const searchInput = document.getElementById("directory-search");
    const categoryFilter = document.getElementById("category-filter");
    const locationFilter = document.getElementById("location-filter");
    const sortFilter = document.getElementById("sort-filter");
    const resultsCount = document.getElementById("results-count");
    const noResults = document.getElementById("no-results");
    const filterForm = document.getElementById("directory-filters");

    // Load all available locations
    const locations = [...new Set(
        businesses.map(business => business.suburb)
    )].sort();

    locations.forEach(location => {
        const option = document.createElement("option");
        option.value = location;
        option.textContent = location;
        locationFilter.appendChild(option);
    });




    const params = new URLSearchParams(window.location.search);

    searchInput.value = params.get("search") || "";
    categoryFilter.value = params.get("category") || "";

    if (categoryFilter.selectedIndex === -1) {
        categoryFilter.value = "";
    }





    function displayBusinesses() {

        const search = searchInput.value.toLowerCase().trim();
        const category = categoryFilter.value;
        const location = locationFilter.value;
        const sort = sortFilter.value;

        let filteredBusinesses = businesses.filter(business => {

            const matchesSearch =
                business.name.toLowerCase().includes(search) ||
                business.description.toLowerCase().includes(search);

            const matchesCategory =
                category === "" || business.category === category;

            const matchesLocation =
                location === "" || business.suburb === location;

            return matchesSearch &&
                   matchesCategory &&
                   matchesLocation;
        });





        if (sort === "rating") {
            filteredBusinesses.sort((a, b) => b.rating - a.rating);
        }

        if (sort === "name-asc") {
            filteredBusinesses.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        if (sort === "name-desc") {
            filteredBusinesses.sort((a, b) =>
                b.name.localeCompare(a.name)
            );
        }




        directory.innerHTML = filteredBusinesses
            .map(createBusinessCard)
            .join("");



            resultsCount.textContent =
            `${filteredBusinesses.length} businesses found`;



            noResults.hidden = filteredBusinesses.length !== 0;

        updateFavouriteButtons();
    }




    searchInput.addEventListener("input", displayBusinesses);
    categoryFilter.addEventListener("change", displayBusinesses);
    locationFilter.addEventListener("change", displayBusinesses);
    sortFilter.addEventListener("change", displayBusinesses);




    filterForm.addEventListener("submit", function(event) {
        event.preventDefault();
        displayBusinesses();
    });




    filterForm.addEventListener("reset", function(event) {
        event.preventDefault();

        searchInput.value = "";
        categoryFilter.value = "";
        locationFilter.value = "";
        sortFilter.value = "default";

        window.history.replaceState({}, "", window.location.pathname);

        displayBusinesses();
    });




    displayBusinesses();
}

initialiseDirectory();





function displayBusinessDetails() {

    const container = document.getElementById("business-details");

    if (!container) return;




    const params = new URLSearchParams(window.location.search);
    const businessId = Number(params.get("id"));

    const business = businesses.find(item => item.id === businessId);




    if (!business) {
        document.getElementById("business-not-found").hidden = false;
        return;
    }




    document.title = `${business.name} | LocalHub`;

    document.getElementById("business-title").textContent =
        business.name;

    const saved = getFavourites().includes(business.id);




    container.innerHTML = `
        <article class="business-detail-card">

            <div class="business-detail-grid">

                <img src="${business.image}"
                    alt="${business.image.endsWith("placeholder.svg") ? "Image unavailable" : "Illustrative photograph of " + getCategoryName(business.category)}"
                    onerror="this.onerror=null; this.src='images/placeholder.svg'; this.alt='Image unavailable'"
                    class="business-detail-image">

                <div class="business-detail-content">

                    <span class="business-category">
                        ${getCategoryName(business.category)}
                    </span>

                    <h2>${business.name}</h2>

                    <p>📍 ${business.suburb}, Kathmandu, Nepal</p>

                    <div class="business-rating">
                        ★ ${business.rating.toFixed(1)} (Sample rating)
                    </div>

                    <p>${business.description}</p>

                    <button type="button"
                        class="favourite-btn ${saved ? "active" : ""}"
                        data-id="${business.id}"
                        aria-pressed="${saved}"
                        aria-label="${saved ? "Remove from favourites" : "Add to favourites"}">
                        ${saved ? "♥" : "♡"}
                    </button>

                </div>

            </div>

            <div class="business-info">

                <h2>Business Information</h2>

                <div class="business-info-grid">

                    <div class="info-item">
                        <h3>🕒 Opening Hours</h3>
                        <p>${business.hours}</p>
                    </div>

                    <div class="info-item">
                        <h3>📍 Location</h3>
                        <p>${business.suburb}, Kathmandu, Nepal</p>
                    </div>

                    <div class="info-item">
                        <h3>✉ Contact Email</h3>
                        <p>${business.email}</p>
                        <small>Sample contact information</small>
                    </div>

                </div>

            </div>

        </article>
    `;




    const relatedBusinesses = businesses.filter(item =>
        item.category === business.category &&
        item.id !== business.id
    );

    if (relatedBusinesses.length > 0) {

        document.getElementById("related-section").hidden = false;

        document.getElementById("related-businesses").innerHTML =
            relatedBusinesses.map(createBusinessCard).join("");
    }

    updateFavouriteButtons();
}

displayBusinessDetails();





function displayFavouriteBusinesses() {
    const container = document.getElementById("favourite-businesses");
    const count = document.getElementById("favourites-count");
    const emptyState = document.getElementById("empty-favourites");

    if (!container) return;

    const favourites = getFavourites();

    const savedBusinesses = businesses.filter(
        business => favourites.includes(business.id)
    );

    container.innerHTML = savedBusinesses
        .map(createBusinessCard)
        .join("");

    count.textContent = `${savedBusinesses.length} saved ${savedBusinesses.length === 1 ? "business" : "businesses"}`;

    emptyState.hidden = savedBusinesses.length !== 0;

    updateFavouriteButtons();
}

displayFavouriteBusinesses();

document.addEventListener("click", function(event) {
    if (event.target.closest(".favourite-btn")) {
        displayFavouriteBusinesses();
    }
});






const contactForm = document.getElementById("contact-form");
const contactSuccess = document.getElementById("contact-success");

if (contactForm && contactSuccess) {
    contactForm.querySelector("button[type=submit]").disabled = false;

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        contactForm.reset();

        contactSuccess.hidden = false;
    });

    contactForm.addEventListener("input", function() {
        contactSuccess.hidden = true;
    });
}






const listingForm = document.getElementById("listing-form");
const listingSuccess = document.getElementById("listing-success");

if (listingForm && listingSuccess) {
    listingForm.querySelector("button[type=submit]").disabled = false;

    listingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!listingForm.checkValidity()) {
            listingForm.reportValidity();
            return;
        }

        listingForm.reset();

        listingSuccess.hidden = false;
    });

    listingForm.addEventListener("input", function() {
        listingSuccess.hidden = true;
    });
}