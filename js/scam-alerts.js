// F6 Scam Alerts
// Written by Omar Mawas (19008492)
// All JavaScript for this page goes here.

// Use case 1
const scams = {
  Cairo: [
    {
      name: "Taxi Meter Scam",
      works: "Drivers may refuse to use the meter and overcharge tourists.",
      avoid: "Use Uber or agree on a fare before the journey starts."
    },
    {
      name: "Souvenir Price Inflation",
      works: "Vendors may charge tourists significantly higher prices for souvenirs.",
      avoid: "Compare prices between shops and negotiate before purchasing."
    },
    {
      name: "Fake Tour Guide",
      works: "Some people pretend to be official guides.",
      avoid: "Book through trusted providers and ask for identification."
    }
  ],

  Luxor: [
    {
      name: "Fake Tour Guide",
      works:: "Unofficial guides may approach tourists and charge high fees.",
      avoid: "Book through trusted providers and ask for official identification."
    },
    {
      name: "Souvenir Price Inflation",
      works: "Vendors may charge tourists significantly higher prices.",
      avoid: "Compare prices between several shops before buying."
    },
    {
      name: "Taxi Overcharge",
      works: "Some drivers may overcharge tourists.",
      avoid: "Agree on the price before starting the ride."
    }
  ],

  Aswan: [
    {
      name: "Tour Boat Scam",
      works: "Some operators quote low prices then add hidden charges.",
      avoid: "Ask for the full cost in writing before agreeing to the trip."
    },
    {
      name: "Souvenir Price Inflation",
      works: "Vendors may charge tourists significantly higher prices.",
      avoid: "Check prices at different stores before purchasing."
    },
    {
      name: "Taxi Overcharge",
      works: "Some drivers may overcharge visitors.",
      avoid: "Confirm the fare before starting your journey."
    }
  ]
};
function renderAlerts(city) {
  const container = document.getElementById("alertsContainer");

  if (container) {

  container.innerHTML = "";

  scams[city].forEach(function (scam, index) {
    container.innerHTML +=
  '<div class="card">' +
  '<p class="card-title">' + scam.name + '</p>' +
  '<p><strong>How it works:</strong> ' + scam.works + '</p>' +

  '<div id="details-' + index + '" class="hidden">' +
  '<p><strong>How to avoid:</strong> ' + scam.avoid + '</p>' +
  '</div>' +

  '<button id="button-' + index + '" class="btn" onclick="toggleDetails(' + index + ')">' +
  'Show More' +
  '</button>' +

  '</div>';
  });
}
}

function changeCity() {
  const city = document.getElementById("citySelect").value;
  renderAlerts(city);
}

function toggleDetails(index) {
  const details = document.getElementById("details-" + index);
  const button = document.getElementById("button-" + index);

  if (details.className === "hidden") {
    details.className = "";
    button.textContent = "Show Less";
  } else {
    details.className = "hidden";
    button.textContent = "Show More";
  }
}

// Use case 2
function submitReport() {
    const city = document.getElementById("reportCity").value;
    const scamType = document.getElementById("scamType").value;
    const description = document.getElementById("description").value;

    const cityError = document.getElementById("cityError");
    const typeError = document.getElementById("typeError");
    const descriptionError = document.getElementById("descriptionError");
    const success = document.getElementById("successMessage");

    cityError.textContent = "";
    typeError.textContent = "";
    descriptionError.textContent = "";
    success.textContent = "";

    cityError.className = "error-text hidden";
    typeError.className = "error-text hidden";
    descriptionError.className = "error-text hidden";
    success.className = "result success hidden";

if (city === "") {
    cityError.textContent = "Please fill in this field";
    cityError.className = "error-text";
}

if (scamType === "") {
    typeError.textContent = "Please fill in this field";
    typeError.className = "error-text";
}

if (description === "") {
    descriptionError.textContent = "Please fill in this field";
    descriptionError.className = "error-text";
}

if (description !== "" && description.length < 20) {
  descriptionError.textContent =
    "Please describe what happened (at least 20 characters)";
  descriptionError.className = "error-text";
}

    success.textContent =
      "Thank you, your report has been received";
    success.className = "result success";

    document.getElementById("reportCity").value = "";
    document.getElementById("scamType").value = "";
    document.getElementById("description").value = "";

}