
const burger = document.getElementById('navburger');
const navLinks = document.getElementById('nav-links');

// Fonction pour ouvrir/fermer le menu
burger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Merci pour votre message, " + (form.prenom.value || "visiteur") + " !");
  form.reset();
});

// Dark mode toggle

const colorToggle = document.getElementById("colorToggle");
let darkMode = true;

colorToggle.addEventListener("click", () => {
  if (darkMode) {
    document.body.style.backgroundColor = "#f1f1f1";
    document.body.style.color = "#000";
    colorToggle.textContent = "Mode sombre 🌙";
  } else {
    document.body.style.backgroundColor = "#050b23";
    document.body.style.color = "#fff";
    colorToggle.textContent = "Changer le thème 🎨";
  }
  darkMode = !darkMode;
});