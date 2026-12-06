// F6 Scam Alerts
// Written by Omar Mawas (19008492)
// All JavaScript for this page goes here.

const scams = {
  Cairo: [
    {
      name: "Taxi Meter Scam",
      summary: "Drivers may refuse to use the meter and overcharge tourists.",
      details:
        "Drivers sometimes claim the meter is broken and quote inflated prices. Use Uber or agree on a fare before the journey starts."
    },
    {
      name: "Souvenir Price Inflation",
      summary:
        "Vendors may charge tourists significantly higher prices for souvenirs.",
      details:
        "Compare prices between shops and negotiate before purchasing."
    }
  ],

  Luxor: [
    {
      name: "Fake Tour Guide",
      summary:
        "Unofficial guides may approach tourists and charge high fees.",
      details:
        "Book through trusted providers and ask for official identification."
    }
  ],

  Aswan: [
    {
      name: "Tour Boat Scam",
      summary:
        "Some operators quote low prices then add hidden charges.",
      details:
        "Ask for the full cost in writing before agreeing to the trip."
    }
  ]
};
function renderAlerts(city) {
  const container = document.getElementById("alertsContainer");

  if (!container) return;

  container.innerHTML = "";

  scams[city].forEach((scam, index) => {
    container.innerHTML += `
      <div class="card">
        <p class="card-title">${scam.name}</p>
        <p>${scam.summary}</p>

        <div id="details-${index}" style="display:none;">
          <p>${scam.details}</p>
        </div>

        <button
          class="btn"
          onclick="toggleDetails(${index})">
          Show More
        </button>
      </div>
    `;
  });
}

function toggleDetails(index) {
  const details = document.getElementById(`details-${index}`);

  if (details.style.display === "none") {
    details.style.display = "block";
  } else {
    details.style.display = "none";
  }
}
const citySelect = document.getElementById("citySelect");

if (citySelect) {
  renderAlerts("Cairo");

  citySelect.addEventListener("change", (e) => {
    renderAlerts(e.target.value);
  });
}
const submitButton = document.getElementById("submitReport");

if (submitButton) {
  submitButton.addEventListener("click", () => {
    const city = document.getElementById("reportCity").value;
    const scamType = document.getElementById("scamType").value;
    const description = document.getElementById("description").value.trim();

    const error = document.getElementById("errorMessage");
    const success = document.getElementById("successMessage");

    error.textContent = "";
    success.textContent = "";

    if (!city || !scamType || !description) {
      error.textContent = "Please fill in all fields";
      return;
    }

    if (description.length < 20) {
      error.textContent =
        "Please describe what happened (at least 20 characters)";
      return;
    }

    success.textContent =
      "Thank you, your report has been received";

    document.getElementById("reportCity").value = "";
    document.getElementById("scamType").value = "";
    document.getElementById("description").value = "";
  });
}