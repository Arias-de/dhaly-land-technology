document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const year = document.getElementById('year');
  const form = document.getElementById('commentForm');
  const tiltCards = document.querySelectorAll('.tilt-card');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  if (window.gsap && window.ScrollTrigger) {
    gsap.from('.hero-copy > *', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: 'power3.out'
    });

    gsap.from('.hero-panel', {
      y: 45,
      opacity: 0,
      duration: 1.15,
      delay: 0.2,
      ease: 'power3.out'
    });

    gsap.utils.toArray('.section').forEach((section) => {
      gsap.from(section.querySelectorAll('.glass-card, .section-heading, .service-pills'), {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 82%'
        }
      });
    });
  }

  if (window.AOS) {
    AOS.init({
      duration: 850,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }

  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateY = ((x / rect.width) - 0.5) * 10;
      const rotateX = ((0.5 - y / rect.height)) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const originalText = button?.textContent || 'Envoyer';

      button.textContent = 'Merci pour votre commentaire !';
      button.disabled = true;

      setTimeout(() => {
        form.reset();
        button.textContent = originalText;
        button.disabled = false;
      }, 1800);
    });
  }
});
