document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const hidePreloader = () => preloader && preloader.classList.add('hidden');
  window.addEventListener('load', () => setTimeout(hidePreloader, 350));
  setTimeout(hidePreloader, 1800);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const siblings = [...entry.target.parentElement.querySelectorAll('.artist, .gallery__item')];
      const index = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), Math.max(0, index) * 120);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.artist, .section__label-bar, .contact__form-side, .contact__info-side, .studio__content').forEach(el => {
    if (!el.classList.contains('artist')) el.classList.add('reveal-on-scroll');
    observer.observe(el);
  });

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const openLightbox = src => {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => lightboxImg.src = '', 300);
  };
  document.querySelectorAll('.artist__photo').forEach(photo => {
    photo.addEventListener('click', () => {
      const img = photo.querySelector('img');
      if (img) openLightbox(img.src);
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const desc = document.getElementById('contactDesc').value.trim();
    const message = 'Olá! Meu nome é ' + name + '.%0A%0AGostaria de conversar sobre uma tatuagem:%0A' + desc;
    window.open('https://wa.me/?text=' + encodeURIComponent('Olá! Meu nome é ' + name + '.\n\nGostaria de conversar sobre uma tatuagem:\n' + desc), '_blank', 'noopener');
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox(); });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
});