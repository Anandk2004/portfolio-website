 // Mobile menu toggle
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');
    toggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });

    // Contact form (demo only)
    document.getElementById('contactForm').addEventListener('submit', e => {
      e.preventDefault();
      alert('Message sent successfully!');
    });

    // Dynamic year in footer
    document.getElementById('year').textContent = new Date().getFullYear();
    document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
  });
});