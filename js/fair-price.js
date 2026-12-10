const items = [
    { name: "Taxi: Giza Pyramids to Downtown", category: "Taxis", min: 150, max: 250 },
    { name: "Taxi: Airport to Downtown", category: "Taxis", min: 200, max: 300 },
    { name: "Ride app, 10 km trip", category: "Taxis", min: 90, max: 140 },
    { name: "Mini pyramids paperweight", category: "Souvenirs", min: 50, max: 150 },
    { name: "Fridge magnet", category: "Souvenirs", min: 20, max: 50 },
    { name: "Key chain", category: "Souvenirs", min: 20, max: 50 },
    { name: "Mini Sphinx or Nefertiti statue", category: "Souvenirs", min: 100, max: 300 },
    { name: "Papyrus painting (small)", category: "Souvenirs", min: 150, max: 400 },
    { name: "Cotton scarf", category: "Souvenirs", min: 100, max: 300 },
    { name: "Silver name cartouche", category: "Souvenirs", min: 300, max: 800 },
    { name: "Taameya (falafel) sandwich", category: "Food", min: 10, max: 20 },
    { name: "Koshari (medium bowl)", category: "Food", min: 40, max: 80 },
    { name: "Shawarma sandwich", category: "Food", min: 80, max: 130 },
    { name: "Fresh juice", category: "Food", min: 30, max: 60 },
    { name: "Tea at a local cafe", category: "Food", min: 15, max: 30 },
    { name: "Camel ride at the Pyramids (1 hour)", category: "Tours", min: 400, max: 600 },
    { name: "Felucca ride in Aswan (2 hours)", category: "Tours", min: 1200, max: 1800 },
    { name: "Horse carriage in Luxor (1 hour)", category: "Tours", min: 300, max: 500 }
    ];
    const itemSelect = document.querySelector("#item");
    const rangeText = document.querySelector("#range");
    const priceInput = document.querySelector("#price");
    const checkBtn = document.querySelector("#check-btn");
    const errorText = document.querySelector("#error");
    const resultBox = document.querySelector("#result");
    const resultTitle = document.querySelector("#result-title");
    const resultText = document.querySelector("#result-text");
    // Use case 1
    itemSelect.addEventListener("input", function () {
    const item = items[itemSelect.value];
    rangeText.textContent = "Fair range: EGP " + item.min + " – " + item.max;
    resultBox.style.display = "none";
    });
    checkBtn.addEventListener("click", function () {
    const item = items[itemSelect.value];
    const price = Number(priceInput.value);
    if (price <= 0) {
    errorText.style.display = "block";
    resultBox.style.display = "none";
    return;
    }
    errorText.style.display = "none";
    resultBox.style.display = "block";
    if (price < item.min) {
    resultTitle.textContent = "Great price";
    resultText.textContent = "EGP " + price + " is below the usual range. Go for it!";
    resultBox.style.borderColor = "#16A34A";
    resultTitle.style.color = "#16A34A";
    } else if (price <= item.max) {
    resultTitle.textContent = "Fair price";
    resultText.textContent = "EGP " + price + " is inside the fair range.";
    resultBox.style.borderColor = "#16A34A";
    resultTitle.style.color = "#16A34A";
    } else if (price <= item.max * 1.5) {
    resultTitle.textContent = "A bit high";
    resultText.textContent = "Try offering around EGP " + item.max + ".";
    resultBox.style.borderColor = "#EA580C";
    resultTitle.style.color = "#EA580C";
    } else {
    resultTitle.textContent = "Rip off";
    resultText.textContent = "EGP " + price + " is more than 1.5 times the fair price. " +
    "Offer around EGP " + item.min + " or walk away.";
    resultBox.style.borderColor = "#DC2626";
    resultTitle.style.color = "#DC2626";
    }
    });
    // Use case 2
    const pills = document.querySelectorAll(".pill-btn");
    const cards = document.querySelectorAll(".item-card");
    const searchInput = document.querySelector("#search");
    const noItems = document.querySelector("#no-items");
    let selectedCategory = "Taxis";
    function showItems() {
    const searchText = searchInput.value.toLowerCase();
    let found = 0;
    for (let i = 0; i < items.length; i++) {
    const name = items[i].name.toLowerCase();
    if (items[i].category === selectedCategory && name.includes(searchText)) {
    cards[i].style.display = "flex";
    found = found + 1;
    } else {
    cards[i].style.display = "none";
    }
    }
    if (found === 0) {
    noItems.style.display = "block";
    } else {
    noItems.style.display = "none";
    }
    }
    for (let i = 0; i < pills.length; i++) {
    pills[i].addEventListener("click", function () {
    selectedCategory = pills[i].textContent;
    for (let j = 0; j < pills.length; j++) {
    pills[j].style.backgroundColor = "#DBEAFE";
    pills[j].style.color = "#1D4ED8";
    }
    pills[i].style.backgroundColor = "#1D4ED8";
    pills[i].style.color = "#FFFFFF";
    showItems();
    });
    }
    searchInput.addEventListener("input", function () {
    showItems();
    });
    showItems();