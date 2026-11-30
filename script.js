// Menu mobile
const burger = document.querySelector('.navbar-burger');
const menu = document.getElementById(burger.dataset.target);

burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-active');
  burger.classList.toggle('is-active', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
});
