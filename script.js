// Scroll fade-in animation
const reveals = document.querySelectorAll('.reveal');
window.addEventListener('scroll', () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add('active');
    }
  });
});

// Form alert
document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks! Your message has been sent.');
  e.target.reset();
});