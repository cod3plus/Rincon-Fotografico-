// Menú responsive
const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
  menuToggle.classList.toggle("active"); // ¡Añade esta línea!
  document.body.classList.toggle("active");
});

document.querySelectorAll("#menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
    menuToggle.classList.remove("active"); // ¡Y esta otra línea!
  });
});

// Animaciones al hacer scroll
const elementos = document.querySelectorAll(".animar");

function animarScroll() {
  elementos.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    const alturaVentana = window.innerHeight - 100;
    if (top < alturaVentana) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", animarScroll);
animarScroll(); // Ejecutar al cargar
