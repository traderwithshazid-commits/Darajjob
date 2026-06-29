// =======================
// Daraj Job's Demo App
// script.js - Step 1
// =======================

// Product List
const products = [
  { name: "Shirt", image: "images/shirt.png" },
  { name: "Pant", image: "images/pant.png" },
  { name: "Mouse", image: "images/mouse.png" },
  { name: "Keyboard", image: "images/keyboard.png" },
  { name: "Speaker", image: "images/speaker.png" },
  { name: "Monitor", image: "images/monitor.png" },
  { name: "Hair Dryer", image: "images/hairdryer.png" },
  { name: "Lighter", image: "images/lighter.png" },
  { name: "Makeup", image: "images/makeup.png" }
];

// Demo Balance
let balance = Number(localStorage.getItem("balance")) || 500;

// Login
function loginUser() {
  const username = document.getElementById("username").value.trim();

  if (!username) {
    alert("Please enter phone number or email.");
    return;
  }

  localStorage.setItem("username", username);

  document.getElementById("profileName").textContent = username;
  document.getElementById("balance").textContent = balance;

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("mainApp").classList.remove("hidden");

  generateProducts();
}

// Auto Login
window.onload = () => {
  const username = localStorage.getItem("username");

  if (username) {
    document.getElementById("profileName").textContent = username;
    document.getElementById("balance").textContent = balance;

    document.getElementById("loginPage").style.display = "none";
    document.getElementById("mainApp").classList.remove("hidden");

    generateProducts();
  }
};

// Random Number
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}