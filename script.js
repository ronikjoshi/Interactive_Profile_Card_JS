const card = document.querySelector(".card");
const nameElement = document.querySelector(".name");
const bioElement = document.querySelector(".bio");
const themeElement = document.querySelector(".theme");

nameElement.textContent = "Ronik Joshi";
bioElement.textContent = "Creative Designer & Frontend Learner";
themeElement.innerHTML = "Fun Mode Activated";

// Write your code here 

card.style.backgroundColor = "fff7fb";
card.style.border = "2px solid #d63384";     
card.style.transform = "scale(1.05)";     

card.classList.toggle("fun-mode");
