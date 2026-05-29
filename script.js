const reveals = document.querySelectorAll('.section-reveal');

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((el) => observer.observe(el));

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
