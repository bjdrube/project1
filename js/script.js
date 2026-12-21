const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const contactForm = document.querySelector('#contactForm');
const formNote = document.querySelector('#formNote');
if (contactForm && formNote) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    formNote.textContent = 'Bedankt! Dit is een demo: er is nog geen e-mailverzending gekoppeld.';
    formNote.classList.add('form-success');
    contactForm.reset();
  });
}
