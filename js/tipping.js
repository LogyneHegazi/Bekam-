const services = [
  { name: "Restaurant", type: "percent", low: 10, high: 15, text: "10–15% of the bill" },
  { name: "Taxi", type: "percent", low: 5, high: 10, text: "5–10% of the fare" },
  { name: "Tour guide", type: "fixed", low: 100, high: 200, text: "EGP 100–200 for the day" },
  { name: "Hotel cleaner", type: "fixed", low: 20, high: 50, text: "EGP 20–50 per day" }
];

const serviceDropdown = document.getElementById("service");

for (let i = 0; i < services.length; i++) {
  serviceDropdown.innerHTML += "<option value='" + i + "'>" + services[i].name + "</option>";
}

const guide = document.getElementById("guide");

services.forEach(s => {
  guide.innerHTML += "<p><strong>" + s.name + ":</strong> " + s.text + "</p>";
});

function showUsualTip() {
  const service = services[serviceDropdown.value];
  document.getElementById("usual-tip").textContent = "Usual tip: " + service.text;
  document.getElementById("result").className = "result success hidden";
}

function calculate() {
  const service = services[serviceDropdown.value];
  const bill = Number(document.getElementById("bill").value);
  const people = Number(document.getElementById("people").value);

  const errorText = document.getElementById("error");
  const resultBox = document.getElementById("result");

  if (bill <= 0) {
    errorText.textContent = "Enter a bill above 0";
    errorText.className = "error-text";
    resultBox.className = "result success hidden";
    return;
  }

  if (people < 1 || people > 20) {
    errorText.textContent = "Enter between 1 and 20 people";
    errorText.className = "error-text";
    resultBox.className = "result success hidden";
    return;
  }

  errorText.className = "error-text hidden";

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

  document.getElementById("tip-text").textContent = "EGP " + tipLow + " – " + tipHigh;
  document.getElementById("total-text").textContent = "EGP " + totalLow + " – " + totalHigh;
  document.getElementById("share-text").textContent = "EGP " + shareLow + " – " + shareHigh;

  resultBox.className = "result success";
}

showUsualTip();
