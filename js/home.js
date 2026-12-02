// Home page
// Written by Logyne Hegazi (17005452)
// Shows a live USD to EGP exchange rate and live Cairo weather,
// and sends searches to the Fair Price Checker.

// ---------- 1. Live exchange rate ----------
// Free API, no key needed: https://open.er-api.com
async function loadRate() {
  const rateText = document.getElementById("rate-text");
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await response.json();          // { rates: { EGP: 48.6, ... } }
    const egp = data.rates.EGP;
    rateText.textContent = "1 USD = " + egp.toFixed(1) + " EGP";
  } catch (error) {
    rateText.textContent = "Rate unavailable";
  }
}

// ---------- 2. Live weather in Cairo ----------
// Free API, no key needed: https://open-meteo.com
async function loadWeather() {
  const weatherText = document.getElementById("weather-text");
  const url = "https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,weather_code";
  try {
    const response = await fetch(url);
    const data = await response.json();          // { current: { temperature_2m: 29, weather_code: 0 } }
    const temp = Math.round(data.current.temperature_2m);
    const sky = describeWeather(data.current.weather_code);
    weatherText.textContent = temp + " °C · " + sky;
  } catch (error) {
    weatherText.textContent = "Weather unavailable";
  }
}

// Open Meteo returns a number code for the sky. This turns it into a word.
function describeWeather(code) {
  if (code === 0) return "Sunny";
  if (code <= 3) return "Partly cloudy";
  if (code <= 48) return "Foggy";
  if (code <= 67) return "Rainy";
  return "Stormy";
}

// ---------- 3. Search box ----------
// Pressing Enter opens the Fair Price Checker with the search text.
document.getElementById("search-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const text = document.getElementById("search-input").value.trim();
  window.location.href = "pages/fair-price.html?search=" + encodeURIComponent(text);
});

loadRate();
loadWeather();
