const menu = document.querySelector('.navbar-menu');
const menuBtn = document.querySelector('.navbar-toggle');

menuBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
    menuBtn.classList.toggle('active');
});
