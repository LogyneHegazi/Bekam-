const sites = [
  { name: "Giza Pyramids", price: 700, hours: 3 },
  { name: "Grand Egyptian Museum", price: 1830, hours: 3 },
  { name: "Egyptian Museum, Tahrir", price: 450, hours: 2.5 },
  { name: "Cairo Citadel", price: 450, hours: 2 },
  { name: "Khan el-Khalili", price: 0, hours: 1.5 }
];

const checks = document.querySelectorAll(".site-check");
const travellersInput = document.querySelector("#travellers");
const currencySelect = document.querySelector("#currency");
const errorText = document.querySelector("#error");
const message = document.querySelector("#message");
const totalBox = document.querySelector("#total-box");
const totalEgp = document.querySelector("#total-egp");
const totalOther = document.querySelector("#total-other");
const totalHours = document.querySelector("#total-hours");

let rates = null;

async function loadRates() {
  const response = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await response.json();

  if (data.result === "success") {
    rates = data.rates;
    updateTrip();
  }
}

function updateTrip() {
  const travellers = Number(travellersInput.value);
  const currency = currencySelect.value;

  if (travellers < 1) {
    errorText.style.display = "block";
    totalBox.style.display = "none";
    message.style.display = "none";
    return;
  }

  if (travellers > 20) {
    errorText.style.display = "block";
    totalBox.style.display = "none";
    message.style.display = "none";
    return;
  }

  errorText.style.display = "none";
  totalBox.style.display = "block";

  // Use case 1
  let cost = 0;
  let hours = 0;
  let picked = 0;

  for (let i = 0; i < sites.length; i++) {
    if (checks[i].checked === true) {
      cost = cost + sites[i].price;
      hours = hours + sites[i].hours;
      picked = picked + 1;
    }
  }

  cost = cost * travellers;
  totalEgp.textContent = "EGP " + cost;

  if (rates === null) {
    totalOther.textContent = "≈ " + currency + " … (loading live rate)";
  } else {
    const converted = cost * rates[currency] / rates["EGP"];
    totalOther.textContent = "≈ " + currency + " " + converted.toFixed(2);
  }

  totalHours.textContent = hours + " hours · " + travellers + " traveller(s)";

  // Use case 2
  if (picked === 0) {
    message.textContent = "Pick at least one site";
    message.style.backgroundColor = "#DBEAFE";
    message.style.display = "flex";
  } else if (hours > 10) {
    message.textContent = "Too much for one day, split it over two days";
    message.style.backgroundColor = "#FFF7ED";
    message.style.display = "flex";
  } else {
    message.style.display = "none";
  }
}

for (let i = 0; i < checks.length; i++) {
  checks[i].addEventListener("click", function () {
    updateTrip();
  });
}

travellersInput.addEventListener("input", function () {
  updateTrip();
});

currencySelect.addEventListener("input", function () {
  updateTrip();
});

updateTrip();
loadRates();
