
  document.addEventListener("DOMContentLoaded", function () {
    const botones = document.querySelectorAll(".opcion p");
    const imagenes = document.querySelectorAll(".item");

    // Mostrar solo cocina al cargar
    imagenes.forEach(imagen => {
      if (imagen.classList.contains("cocina")) {
        imagen.style.display = "block";
      } else {
        imagen.style.display = "none";
      }
    });

    // Agregar clase activa a "Cocina"
    botones.forEach(b => {
      if (b.textContent.trim().toLowerCase() === "cocina") {
        b.classList.add("activo");
      } else {
        b.classList.remove("activo");
      }
    });

    // Filtrar por categoría al hacer clic
    botones.forEach(boton => {
      boton.addEventListener("click", () => {
        const categoria = boton.textContent.trim().toLowerCase();

        botones.forEach(b => b.classList.remove("activo"));
        boton.classList.add("activo");

        imagenes.forEach(imagen => {
          imagen.style.display = imagen.classList.contains(categoria) ? "block" : "none";
        });
      });
    });
  });
