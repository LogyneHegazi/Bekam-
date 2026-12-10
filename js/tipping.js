const services = [
  { name: "Restaurant", type: "percent", low: 10, high: 15, text: "10–15% of the bill" },
  { name: "Taxi", type: "percent", low: 5, high: 10, text: "5–10% of the fare" },
  { name: "Tour guide", type: "fixed", low: 100, high: 200, text: "EGP 100–200 for the day" },
  { name: "Hotel cleaner", type: "fixed", low: 20, high: 50, text: "EGP 20–50 per day" }
];

const serviceSelect = document.querySelector("#service");
const usualTip = document.querySelector("#usual-tip");
const billInput = document.querySelector("#bill");
const peopleInput = document.querySelector("#people");
const calculateBtn = document.querySelector("#calculate-btn");
const errorText = document.querySelector("#error");
const resultBox = document.querySelector("#result");
const tipText = document.querySelector("#tip-text");
const totalText = document.querySelector("#total-text");
const shareText = document.querySelector("#share-text");

// Use case 1
serviceSelect.addEventListener("input", function () {
  const service = services[serviceSelect.value];
  usualTip.textContent = "Usual tip: " + service.text;
  resultBox.style.display = "none";
});

calculateBtn.addEventListener("click", function () {
  const service = services[serviceSelect.value];
  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);

  resultBox.style.display = "none";
  errorText.style.display = "block";

  if (bill <= 0) {
    errorText.textContent = "Enter a bill above 0";
    return;
  }

  // Use case 2
  if (people < 1) {
    errorText.textContent = "Enter between 1 and 20 people";
    return;
  }

  if (people > 20) {
    errorText.textContent = "Enter between 1 and 20 people";
    return;
  }

  errorText.style.display = "none";

  let tipLow = service.low;
  let tipHigh = service.high;

  if (service.type === "percent") {
    tipLow = Math.round(bill * service.low / 100);
    tipHigh = Math.round(bill * service.high / 100);
  }

  const totalLow = bill + tipLow;
  const totalHigh = bill + tipHigh;
  const shareLow = Math.round(totalLow / people / 5) * 5;
  const shareHigh = Math.round(totalHigh / people / 5) * 5;

  tipText.textContent = "EGP " + tipLow + " – " + tipHigh;
  totalText.textContent = "EGP " + totalLow + " – " + totalHigh;
  shareText.textContent = "EGP " + shareLow + " – " + shareHigh;
  resultBox.style.display = "block";
});
