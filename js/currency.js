const amountInput = document.querySelector("#amount");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const swapBtn = document.querySelector("#swap-btn");
const convertBtn = document.querySelector("#convert-btn");
const errorText = document.querySelector("#error");
const resultBox = document.querySelector("#result");
const resultLine = document.querySelector("#result-line");
const rateLine = document.querySelector("#rate-line");
const quickFrom = document.querySelectorAll(".quick-from");
const quickTo = document.querySelectorAll(".quick-to");
const statusText = document.querySelector("#status");

const quickAmounts = [50, 100, 500, 1000];

let rates = null;
let lastUpdated = "";

async function loadRates() {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await response.json();

    if (data.result === "success") {
        rates = data.rates;
        lastUpdated = data.time_last_update_utc;

        statusText.textContent =
            "Live rates from open.er-api.com · Last updated: " + lastUpdated;

        updateQuick();
    }
}

function showError(message) {
    errorText.textContent = message;
    errorText.style.display = "block";
    resultBox.style.display = "none";
}

// Use case 1
function convert() {
    const amount = Number(amountInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    if (rates === null) {
        showError("Rates unavailable, please try again later");
        statusText.textContent = "Rates unavailable, please try again later";
        return;
    }

    if (amount <= 0) {
        showError("Enter an amount above 0");
        return;
    }

    if (from === to) {
        showError("Choose two different currencies");
        return;
    }

    const rate = rates[to] / rates[from];
    const converted = amount * rate;

    errorText.style.display = "none";

    resultLine.textContent =
        amount + " " + from + " = " + converted.toFixed(2) + " " + to;

    rateLine.textContent =
        "Rate used: 1 " + from + " = " + rate.toFixed(4) + " " + to +
        " · Last updated: " + lastUpdated;

    resultBox.style.display = "block";
}

function updateQuick() {
    const from = fromSelect.value;
    const to = toSelect.value;

    for (let i = 0; i < quickAmounts.length; i++) {
        quickFrom[i].textContent = quickAmounts[i] + " " + from;

        if (rates === null) {
            quickTo[i].textContent = "…";
        } else if (from === to) {
            quickTo[i].textContent = "…";
        } else {
            const converted =
                quickAmounts[i] * rates[to] / rates[from];

            quickTo[i].textContent = converted.toFixed(2) + " " + to;
        }
    }
}

convertBtn.addEventListener("click", function () {
    convert();
});

fromSelect.addEventListener("input", function () {
    updateQuick();
});

toSelect.addEventListener("input", function () {
    updateQuick();
});

// Use case 2
swapBtn.addEventListener("click", function () {
    const from = fromSelect.value;

    fromSelect.value = toSelect.value;
    toSelect.value = from;

    updateQuick();

    if (resultBox.style.display === "block") {
        convert();
    }
});

updateQuick();
loadRates();