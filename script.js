document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const hidePreloader = () => preloader && preloader.classList.add('hidden');
  window.addEventListener('load', () => setTimeout(hidePreloader, 500));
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

  const images = [
    '202209220543T.jpg','202209220611T.jpg','202209220701T.jpg',
    '202209220815T.jpg','202209220861T.jpg','202209220874T.jpg',
    '202209220893T.jpg','202209220905T.jpg','202209220928T.jpg','202209220959T.jpg'
  ];
  const portfolioData = {
    realismo: { name: 'Realismo', style: 'Preto e cinza' },
    blackgrey: { name: 'Black & Grey', style: 'Sombras e texturas' },
    projetos: { name: 'Projetos', style: 'Arte personalizada' }
  };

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
    photo.addEventListener('click', e => {
      if (e.target.closest('.artist__view-btn')) return;
      const img = photo.querySelector('img');
      if (img) openLightbox(img.src);
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  const modal = document.getElementById('portfolioModal');
  const grid = document.getElementById('portfolioGrid');
  const closePortfolio = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.artist__view-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const data = portfolioData[btn.dataset.artist];
      if (!data) return;
      document.getElementById('portfolioArtistName').textContent = data.name;
      document.getElementById('portfolioArtistStyle').textContent = data.style;
      grid.innerHTML = images.map(file => `<div class="gallery__item" data-lightbox><img src="./images/${file}" alt="Trabalho Messano Tattoo" loading="lazy"></div>`).join('');
      grid.querySelectorAll('.gallery__item').forEach(item => item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) openLightbox(img.src);
      }));
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  document.getElementById('portfolioClose').addEventListener('click', closePortfolio);
  modal.addEventListener('click', e => { if (e.target === modal) closePortfolio(); });

  document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const desc = document.getElementById('contactDesc').value.trim();
    const message = `Olá! Meu nome é ${name}.\n\nGostaria de conversar sobre uma tatuagem:\n${desc}`;
    window.open('https://wa.me/?text=' + encodeURIComponent(message), '_blank', 'noopener');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('active')) closeLightbox();
      if (modal.classList.contains('active')) closePortfolio();
    }
  });
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
});