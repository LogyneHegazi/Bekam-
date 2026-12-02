// F1 Fair Price Checker
// Written by Logyne Hegazi (17005452)
const items = [
    { name: "Taxi: Giza Pyramids to Downtown", category: "Taxis", min: 150, max: 250, tip: "Agree the price before you get in." },
    { name: "Taxi: Airport to Downtown", category: "Taxis", min: 200, max: 300, tip: "Use the official taxi rank or a ride app." },
    { name: "Ride app, 10 km trip", category: "Taxis", min: 90, max: 140, tip: "The app price is the fair price. Don't pay extra." },
    { name: "Mini pyramids paperweight", category: "Souvenirs", min: 50, max: 150, tip: "Shops near the Pyramids charge more than Khan el Khalili." },
    { name: "Fridge magnet", category: "Souvenirs", min: 20, max: 50, tip: "Buy a few together for a better price." },
    { name: "Key chain", category: "Souvenirs", min: 20, max: 50, tip: "Ask for a price for five, not one." },
    { name: "Mini Sphinx or Nefertiti statue", category: "Souvenirs", min: 100, max: 300, tip: "Start by offering a third of the first price." },
    { name: "Papyrus painting (small)", category: "Souvenirs", min: 150, max: 400, tip: "Real papyrus doesn't tear when you bend it gently." },
    { name: "Cotton scarf", category: "Souvenirs", min: 100, max: 300, tip: "Feel the fabric. Real cotton is soft, not shiny." },
    { name: "Silver name cartouche", category: "Souvenirs", min: 300, max: 800, tip: "The price depends on the weight of the silver." },
    { name: "Taameya (falafel) sandwich", category: "Food", min: 10, max: 20, tip: "Street stalls are cheaper than tourist cafes." },
    { name: "Koshari (medium bowl)", category: "Food", min: 40, max: 80, tip: "Prices are on the wall, so no bargaining needed." },
    { name: "Shawarma sandwich", category: "Food", min: 80, max: 130, tip: "Check the menu price before you order." },
    { name: "Fresh juice", category: "Food", min: 30, max: 60, tip: "Sugarcane juice is the cheapest and very local." },
    { name: "Tea at a local cafe", category: "Food", min: 15, max: 30, tip: "Tourist cafes near the sites can charge double." },
    { name: "Camel ride at the Pyramids (1 hour)", category: "Tours", min: 400, max: 600, tip: "Agree the price and the time before you get on." },
    { name: "Felucca ride in Aswan (2 hours)", category: "Tours", min: 1200, max: 1800, tip: "The price is for the whole boat, not per person." },
    { name: "Horse carriage in Luxor (1 hour)", category: "Tours", min: 300, max: 500, tip: "Agree the full route before you start." }
  ];
  
  const dropdown = document.getElementById("item");
  
  for (let i = 0; i < items.length; i++) {
    dropdown.innerHTML += "<option value='" + i + "'>" + items[i].name + "</option>";
  }
  
  // Use case 1
  function showRange() {
    const item = items[dropdown.value];
    document.getElementById("range").textContent = "Fair range: EGP " + item.min + " – " + item.max;
  
    document.getElementById("result").className = "result hidden";
  }
  
  function checkPrice() {
    const item = items[dropdown.value];
    const price = Number(document.getElementById("price").value);
  
    const errorText = document.getElementById("error");
    const resultBox = document.getElementById("result");
    const resultTitle = document.getElementById("result-title");
    const resultText = document.getElementById("result-text");
  
    if (price <= 0) {
      errorText.className = "error-text";
      resultBox.className = "result hidden";
      return;
    }
  
    errorText.className = "error-text hidden";
  
    if (price < item.min) {
      resultBox.className = "result success";
      resultTitle.textContent = "Great price";
      resultText.textContent = "EGP " + price + " is below the usual range. Go for it!";
    } else if (price <= item.max) {
      resultBox.className = "result success";
      resultTitle.textContent = "Fair price";
      resultText.textContent = "EGP " + price + " is inside the fair range.";
    } else if (price <= item.max * 1.5) {
      resultBox.className = "result warning";
      resultTitle.textContent = "A bit high";
      resultText.textContent = "Try offering around EGP " + item.max + ".";
    } else {
      resultBox.className = "result error";
      resultTitle.textContent = "Rip off";
      resultText.textContent = "EGP " + price + " is more than 1.5 times the fair price. Offer around EGP " + item.min + " or walk away.";
    }
  }
  
  // Use case 2
  let selectedCategory = "Taxis";
  const categories = ["Taxis", "Souvenirs", "Food", "Tours"];
  
  function showCategory(category) {
    selectedCategory = category;
  
    categories.forEach(c => {
      document.getElementById("pill-" + c).className = "pill-btn";
    });
    document.getElementById("pill-" + category).className = "pill-btn active";
  
    showItems();
  }
  
  function showItems() {
    const searchText = document.getElementById("search").value.toLowerCase();
    const list = document.getElementById("list");
  
    const matches = items.filter(item =>
      item.category === selectedCategory && item.name.toLowerCase().includes(searchText)
    );
  
    list.innerHTML = "";
  
    if (matches.length === 0) {
      list.innerHTML = "<p class='muted'>No items found</p>";
      return;
    }
  
    matches.forEach(item => {
      list.innerHTML +=
        "<div class='card'>" +
          "<p class='card-title'>" + item.name + "</p>" +
          "<p class='price-range'>EGP " + item.min + " – " + item.max + "</p>" +
          "<p class='caption'>" + item.tip + "</p>" +
        "</div>";
    });
  }
  
  showRange();
  showItems();
