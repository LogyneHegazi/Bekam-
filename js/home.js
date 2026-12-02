async function loadRate() {
  const response = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await response.json();

  const egp = data.rates.EGP;
  document.getElementById("rate-text").textContent = "1 USD = " + egp.toFixed(1) + " EGP";
}

async function loadWeather() {
  const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,weather_code");
  const data = await response.json();

  const temp = Math.round(data.current.temperature_2m);
  const sky = describeWeather(data.current.weather_code);
  document.getElementById("weather-text").textContent = temp + " °C · " + sky;
}

function describeWeather(code) {
  if (code === 0) {
    return "Sunny";
  } else if (code <= 3) {
    return "Partly cloudy";
  } else if (code <= 48) {
    return "Foggy";
  } else if (code <= 67) {
    return "Rainy";
  } else {
    return "Stormy";
  }
}

loadRate();
loadWeather();