const toggle = document.getElementById('menu-toggle');
const navLinksContainer = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('#nav-links a'); // todos los links dentro del menú

// Alternar clase "show" en el contenedor al hacer click en el toggle
toggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('show');
  toggle.classList.toggle('active'); // opcional, si querés cambiar estilo del botón también
});

// Cerrar el menú al hacer click en un link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('show');
    toggle.classList.remove('active');
  });
});
