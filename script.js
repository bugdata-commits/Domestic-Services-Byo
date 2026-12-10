const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav?.classList.toggle('is-open', !isOpen);
  menuButton.querySelector('.sr-only').textContent = isOpen ? 'Open navigation' : 'Close navigation';
  menuButton.querySelector('.menu-glyph').textContent = isOpen ? '☰' : '×';
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) {
      menuButton.querySelector('.sr-only').textContent = 'Open navigation';
      menuButton.querySelector('.menu-glyph').textContent = '☰';
    }
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
