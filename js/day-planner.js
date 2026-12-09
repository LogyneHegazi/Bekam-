// F3 Weather-Smart Day Planner
// Written by Adam Tamer (19001108)

// Coordinates and backup temperatures for each city
const cityData = {
  Cairo: { lat: 30.04, lon: 31.24, temp: 22, max: 24 },
  Giza:  { lat: 30.01, lon: 31.21, temp: 22, max: 24 },
  Luxor: { lat: 25.69, lon: 32.64, temp: 24, max: 26 },
  Aswan: { lat: 24.09, lon: 32.90, temp: 25, max: 27 }
};

// Sites list for each city (Indoor vs Outdoor + best time to visit)
const sites = [
  { city: "Cairo", name: "Grand Egyptian Museum", type: "Indoor", best: "Best 11:00 AM – 3:00 PM" },
  { city: "Cairo", name: "Egyptian Museum, Tahrir", type: "Indoor", best: "Best 12:00 – 4:00 PM" },
  { city: "Cairo", name: "Khan el-Khalili Bazaar", type: "Outdoor", best: "Best after 6:00 PM (cooler)" },

  { city: "Giza", name: "Grand Egyptian Museum", type: "Indoor", best: "Best 11:00 AM – 3:00 PM" },
  { city: "Giza", name: "Giza Pyramids", type: "Outdoor", best: "Best 8:00 – 11:00 AM" },
  { city: "Giza", name: "Saqqara Step Pyramid", type: "Outdoor", best: "Best 9:00 AM – 12:00 PM" },

  { city: "Luxor", name: "Karnak Temple", type: "Outdoor", best: "Best 7:00 – 10:00 AM" },
  { city: "Luxor", name: "Valley of the Kings", type: "Outdoor", best: "Best 6:00 – 9:00 AM" },
  { city: "Luxor", name: "Luxor Museum", type: "Indoor", best: "Best 12:00 – 3:00 PM" },

  { city: "Aswan", name: "Philae Temple", type: "Outdoor", best: "Best 7:30 – 10:30 AM" },
  { city: "Aswan", name: "Unfinished Obelisk", type: "Outdoor", best: "Best 8:30 – 11:00 AM" },
  { city: "Aswan", name: "Nubian Museum", type: "Indoor", best: "Best 12:00 – 3:30 PM" }
];

let selectedCity = "Cairo";

// Turn Open-Meteo weather codes into simple text
function getWeatherText(code) {
  if (code === 0) return "Sunny";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  return "Clear";
}

// Fetch live weather for the chosen city
async function loadCityWeather(city) {
  selectedCity = city;
  updateActivePill(city);

  const info = cityData[city];
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=" + info.lat +
    "&longitude=" + info.lon +
    "&current=temperature_2m,weather_code&daily=temperature_2m_max&timezone=auto";

  try {
    const response = await fetch(url);
    const data = await response.json();

    const temp = Math.round(data.current.temperature_2m);
    const maxTemp = data.daily && data.daily.temperature_2m_max
      ? Math.round(data.daily.temperature_2m_max[0])
      : temp;
    const sky = getWeatherText(data.current.weather_code);

    showWeatherAndSites(city, temp, maxTemp, sky, "Live weather");
  } catch (err) {
    // Fallback if offline or API is slow
    showWeatherAndSites(city, info.temp, info.max, "Sunny", "Backup weather");
  }
}

// Highlight the selected city button
function updateActivePill(city) {
  const pills = document.querySelectorAll("#city-pills .pill-btn");
  pills.forEach(function (btn) {
    if (btn.textContent.trim() === city) {
      btn.className = "pill-btn active";
    } else {
      btn.className = "pill-btn";
    }
  });
}

// Display weather card, advice banner, and sorted sites
function showWeatherAndSites(city, temp, maxTemp, sky, statusLabel) {
  const isHot = temp >= 35 || maxTemp >= 35;

  document.getElementById("weather-city").textContent = city + " · now";
  document.getElementById("weather-temp").textContent = temp + " °C";
  document.getElementById("weather-desc").textContent = sky + " · Today's max " + maxTemp + " °C";
  document.getElementById("weather-badge").textContent = statusLabel;

  const note = document.getElementById("weather-note");
  if (isHot) {
    note.className = "note warn";
    note.textContent = "Hot day (35 °C or more): showing indoor sites first.";
  } else {
    note.className = "note ok";
    note.textContent = "Pleasant day: showing outdoor sites first.";
  }

  renderSites(city, isHot);
}

// Sort sites based on whether it is hot or pleasant
function renderSites(city, isHot) {
  const container = document.getElementById("sites-list");
  const matching = sites.filter(function (item) {
    return item.city === city;
  });

  const firstType = isHot ? "Indoor" : "Outdoor";

  matching.sort(function (a, b) {
    if (a.type === firstType && b.type !== firstType) return -1;
    if (a.type !== firstType && b.type === firstType) return 1;
    return 0;
  });

  container.innerHTML = "";

  matching.forEach(function (site) {
    container.innerHTML +=
      "<a class='row' href='trip-builder.html?site=" + encodeURIComponent(site.name) + "'>" +
        "<span class='grow'>" +
          "<span class='card-title'>" + site.name + "</span>" +
          "<span class='caption'>" + site.type + " · " + site.best + "</span>" +
        "</span>" +
        "<span>›</span>" +
      "</a>";
  });
}

// Start with Cairo on page load
loadCityWeather("Cairo");