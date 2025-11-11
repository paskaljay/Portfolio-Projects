// Conversion constants
const METER_TO_FEET = 3.28084;
const LITER_TO_GALLON = 0.264172;
const KILO_TO_POUND = 2.20462;

// DOM Elements
const input = document.getElementById("value-input");
const convertBtn = document.getElementById("convert-btn");

const lengthEl = document.getElementById("length-result");
const volumeEl = document.getElementById("volume-result");
const massEl = document.getElementById("mass-result");

// Round to 3 decimals
function roundTo3(num) {
  return Math.round(num * 1000) / 1000;
}

// Conversion logic
function convertUnits() {
  const value = parseFloat(input.value);

  if (isNaN(value) || value <= 0) {
    lengthEl.textContent = "Enter a valid number.";
    volumeEl.textContent = "";
    massEl.textContent = "";
    return;
  }

  // Length (meters ↔ feet)
  const feet = roundTo3(value * METER_TO_FEET);
  const meters = roundTo3(value / METER_TO_FEET);
  lengthEl.textContent = `${value} meters = ${feet} feet | ${value} feet = ${meters} meters`;

  // Volume (liters ↔ gallons)
  const gallons = roundTo3(value * LITER_TO_GALLON);
  const liters = roundTo3(value / LITER_TO_GALLON);
  volumeEl.textContent = `${value} liters = ${gallons} gallons | ${value} gallons = ${liters} liters`;

  // Mass (kilograms ↔ pounds)
  const pounds = roundTo3(value * KILO_TO_POUND);
  const kilos = roundTo3(value / KILO_TO_POUND);
  massEl.textContent = `${value} kilos = ${pounds} pounds | ${value} pounds = ${kilos} kilos`;
}

// Run on click
convertBtn.addEventListener("click", convertUnits);
