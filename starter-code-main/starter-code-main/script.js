document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const body = document.body;
  const menu = document.querySelector("#menu");
  const nav = document.querySelector(".links");
  const sections = document.querySelectorAll("section");

  // CARRUSEL DE PROYECTOS
  const projectsWrapper = document.querySelector(".projects-wrapper");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const scrollAmount = 320; // distancia de desplazamiento

  nextBtn.addEventListener("click", () => {
    projectsWrapper.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    projectsWrapper.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });

  // MENU RESPONSIVO
  menu.onclick = () => {
    menu.classList.toggle("bx-x");
    nav.classList.toggle("active");
  };

  // MODO TEMA
  if (!localStorage.getItem("theme")) {
    // Si no hay preferencia guardada, iniciamos en oscuro
    body.classList.remove("light-mode");
    themeToggle.innerHTML = '<i class="bx bx-sun"></i>'; // Ícono de sol
  } else {
    // Cargar preferencia guardada
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      body.classList.add("light-mode");
      themeToggle.innerHTML = '<i class="bx bx-moon"></i>';
    } else {
      themeToggle.innerHTML = '<i class="bx bx-sun"></i>';
    }
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
      themeToggle.innerHTML = '<i class="bx bx-moon"></i>';
      localStorage.setItem("theme", "light");
    } else {
      themeToggle.innerHTML = '<i class="bx bx-sun"></i>';
      localStorage.setItem("theme", "dark");
    }
  });

  // ANIMACIÓN DE SECCIONES AL SCROLL
  window.addEventListener("scroll", () => {
    const triggerBottom = (window.innerHeight / 5) * 4;

    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;

      if (sectionTop < triggerBottom) {
        section.classList.add("active");
      } else {
        section.classList.remove("active");
      }
    });
  });
});
