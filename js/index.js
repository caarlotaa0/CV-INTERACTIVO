// Seleccionamos los elementos
const hamburguesa = document.querySelector('.menu-hamburguesa');
const sidebar = document.querySelector('.sidebar');

// Función para abrir/cerrar sidebar al hacer clic en la hamburguesa
hamburguesa.addEventListener('click', () => {
  const isOpen = sidebar.style.right === "0px";

  if (isOpen) {
    sidebar.style.right = "-250px";          // Cierra el sidebar
    hamburguesa.classList.remove('open');    // Vuelve hamburguesa normal
  } else {
    sidebar.style.right = "0px";             // Abre el sidebar
    hamburguesa.classList.add('open');       // Cambia hamburguesa a "X"
  }
});

// Cierra sidebar al hacer clic fuera del menú
document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !hamburguesa.contains(e.target)) {
    sidebar.style.right = "-250px";
    hamburguesa.classList.remove('open');     // Vuelve hamburguesa normal
  }
});