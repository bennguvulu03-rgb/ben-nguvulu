// Effet de lumière (Lighting effect) suivant la souris
const lighting = document.getElementById('lighting');

document.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    lighting.style.left = `${x}px`;
    lighting.style.top = `${y}px`;
});

// Menu mobile interactif
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('nav ul');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fermer le menu mobile lors d'un clic sur un lien
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});