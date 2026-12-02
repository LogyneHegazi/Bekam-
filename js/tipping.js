// F7 Tipping Calculator
// Written by Sama Hashish (19009882)


const service = document.getElementById("service");
const bill = document.getElementById("bill");
const people = document.getElementById("people");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const tipNote = document.getElementById("tip-note");

calculateBtn.addEventListener("click", function () {
  const billAmount = Number(bill.value);
  const numberOfPeople = Number(people.value);
  const selectedService = service.value;

  if (billAmount <= 0 || numberOfPeople <= 0) {
    result.innerHTML = "<p class='error-text'>Please enter a valid bill and number of people.</p>";
    return;
  }

  let tip = 0;

  if (selectedService === "restaurant") {
    tip = billAmount * 0.125;
    tipNote.textContent = "Usual tip for restaurants: 10–15% of the bill";
  } 
  else if (selectedService === "tour-guide") {
    tip = 150 * numberOfPeople;
    tipNote.textContent = "Usual tip for tour guides: EGP 100–200 per person";
  } 
  else if (selectedService === "hotel-cleaner") {
    tip = 35 * numberOfPeople;
    tipNote.textContent = "Usual tip for hotel cleaners: EGP 20–50 per person";
  } 
  else if (selectedService === "taxi") {
    tip = Math.ceil(billAmount / 5) * 5 - billAmount;
    tipNote.textContent = "For taxis, rounding up the fare is common";
  }

  if (selectedService !=="taxi") {
    tip = Math.round(tip / 5 ) * 5;
  }

  const total = billAmount + tip;
  const perPerson = total / numberOfPeople;

  result.innerHTML = `
    <p>Suggested tip: <strong>EGP ${tip.toFixed(0)}</strong></p>
    <p>Bill + tip: <strong>EGP ${total.toFixed(0)}</strong></p>
    <p>Each person pays: <strong>EGP ${perPerson.toFixed(0)}</strong></p>
  `;
});
