const tripSites = document.querySelector("#trip-sites");
const tripCost = document.querySelector("#trip-cost");
const tripTime = document.querySelector("#trip-time");

function updateTripTotals() {
  let totalCost = 0;
  let totalMinutes = 0;

  for (const site of tripSites.querySelectorAll("input:checked")) {
    totalCost += Number(site.dataset.price);
    totalMinutes += Number(site.dataset.minutes);
  }

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  tripCost.textContent = `EGP ${totalCost.toLocaleString("en-EG")}`;
  tripTime.textContent = hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
}

tripSites.addEventListener("change", updateTripTotals);
updateTripTotals();
