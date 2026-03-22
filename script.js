const elements = document.querySelectorAll('.reveal, .reveal-delay');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
});

elements.forEach((element) => observer.observe(element));
