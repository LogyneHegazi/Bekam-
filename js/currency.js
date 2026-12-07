// F2 Currency Converter
// Written by Essam Mostafa (13004743)
// All JavaScript for this page goes here.

const API_URL = "https://open.er-api.com/v6/latest/USD";

// Currencies a visitor is most likely to want, plus the Gulf ones tourists use in Egypt
const CURRENCIES = [
  "EGP", "USD", "EUR", "GBP", "SAR", "AED", "KWD", "QAR", "BHD", "OMR",
  "JOD", "CHF", "JPY", "CNY", "INR", "CAD", "AUD", "SEK", "NOK", "DKK",
  "PLN", "CZK", "TRY", "BRL", "ZAR", "RUB", "MAD", "TND"
];

const QUICK_AMOUNTS = [50, 100, 500, 1000];

let rates = null;
let updatedLabel = "";

const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const amountInput = document.getElementById("amount");
const errorText = document.getElementById("error");
const resultBox = document.getElementById("result");
const resultLine = document.getElementById("result-line");
const rateLine = document.getElementById("rate-line");
const quickList = document.getElementById("quick-list");

// ---------- Set up the two dropdowns ----------
function fillSelects() {
  CURRENCIES.forEach(function (code) {
    fromSelect.innerHTML += "<option value='" + code + "'>" + code + "</option>";
    toSelect.innerHTML += "<option value='" + code + "'>" + code + "</option>";
  });

  fromSelect.value = "EGP";
  toSelect.value = "USD";
}

// ---------- Load the live rates once ----------
async function loadRates() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (data.result !== "success" || !data.rates) {
      throw new Error("No rates");
    }

    rates = data.rates;
    updatedLabel = "Updated " + formatUpdated(data.time_last_update_utc);
    updateQuick();
  } catch (error) {
    showError("Live rates are not available right now. Check your connection and reload the page.");
  }
}

function formatUpdated(raw) {
  const date = new Date(raw);
  if (isNaN(date.getTime())) {
    return "just now";
  }
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " +
    date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

// ---------- The maths ----------
// The API gives every rate against 1 USD, so cross rate = rates[to] / rates[from]
function convertAmount(amount, from, to) {
  return amount * (rates[to] / rates[from]);
}

function formatMoney(value) {
  if (value === 0) {
    return "0";
  }
  if (value < 0.01) {
    return value.toFixed(4);
  }
  const rounded = Math.round(value * 100) / 100;
  return rounded.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function formatAmount(value) {
  return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// ---------- Use case 1: convert ----------
function convert() {
  const amount = Number(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!rates) {
    showError("Live rates are still loading. Try again in a second.");
    return;
  }

  if (!amount || amount <= 0) {
    showError("Please enter an amount above 0");
    resultBox.className = "result hidden";
    return;
  }

  hideError();

  const converted = convertAmount(amount, from, to);
  const rate = rates[to] / rates[from];

  resultLine.textContent = formatAmount(amount) + " " + from + " = " + formatMoney(converted) + " " + to;
  rateLine.textContent = "Rate used: 1 " + from + " = " + rate.toFixed(4) + " " + to + " · " + updatedLabel;
  resultBox.className = "result live";
}

function swapCurrencies() {
  const from = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = from;

  updateQuick();

  // If a result is on screen, flip it too so the page never shows a stale answer
  if (!resultBox.classList.contains("hidden")) {
    convert();
  }
}

// ---------- Use case 2: quick amounts ----------
function updateQuick() {
  if (!rates) {
    quickList.innerHTML = "<p class='muted'>Loading live rates…</p>";
    return;
  }

  const from = fromSelect.value;
  const to = toSelect.value;

  quickList.innerHTML = "";

  QUICK_AMOUNTS.forEach(function (amount) {
    const converted = convertAmount(amount, from, to);

    quickList.innerHTML +=
      "<div class='quick-row'>" +
        "<span>" + formatAmount(amount) + " " + from + "</span>" +
        "<span>" + formatMoney(converted) + " " + to + "</span>" +
      "</div>";
  });
}

// ---------- Small helpers ----------
function showError(message) {
  errorText.textContent = message;
  errorText.className = "error-text";
}

function hideError() {
  errorText.className = "error-text hidden";
}

// Pressing Enter in the amount field converts, like the Convert button
amountInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    convert();
  }
});

// ---------- Start ----------
fillSelects();
updateQuick();
loadRates();
