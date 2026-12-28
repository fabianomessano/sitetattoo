/* ═══════════════════════════════════════════
   GOLD COAST TATTOO — INTERACTIONS
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ══════════════════════════════════════════
  // 0. PRELOADER & VIMEO API
  // ══════════════════════════════════════════
  const preloader = document.getElementById('preloader');

  if (preloader) {
    if (typeof Vimeo !== 'undefined') {
      const activeHeroIframe = isMobile
        ? document.querySelector('.hero__video--mobile')
        : document.querySelector('.hero__video--desktop');

      if (activeHeroIframe) {
        const player = new Vimeo.Player(activeHeroIframe);
        let preloaderRemoved = false;

        const hidePreloader = () => {
          if (!preloaderRemoved) {
            preloader.classList.add('hidden');
            preloaderRemoved = true;
          }
        };

        // Listen for the exact moment the video begins rendering frames
        player.on('play', hidePreloader);

        // Fallback: forcefully remove preloader if Vimeo stalls
        setTimeout(hidePreloader, 8000);
      } else {
        preloader.classList.add('hidden');
      }
    } else {
      // Fallback if Vimeo SDK fails to load
      window.addEventListener('load', () => {
        setTimeout(() => preloader.classList.add('hidden'), 500);
      });
    }
  }

  // ── Intersection Observer — Reveal on Scroll ──
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const siblings = entry.target.parentElement.querySelectorAll('.artist, .gallery__item');
        const index = Array.from(siblings).indexOf(entry.target);

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 120);

        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.artist').forEach(el => revealObserver.observe(el));
  document.documentElement.classList.add('js-reveal');

  document.querySelectorAll('.gallery__item').forEach(el => {
    el.classList.add('reveal-on-scroll');
    revealObserver.observe(el);
  });

  document.querySelectorAll('.section__label-bar, .contact__form-side, .contact__info-side, .studio__content').forEach(el => {
    el.classList.add('reveal-on-scroll');
    revealObserver.observe(el);
  });

  // ── Lightbox ──
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src) => {
    lightboxImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 300);
  };

  document.querySelectorAll('[data-lightbox]').forEach(item => {
    item.addEventListener('click', (e) => {
      if (e.target.closest('.artist__view-btn')) return;
      const img = item.querySelector('img');
      if (img) openLightbox(img.src);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ── Portfolio Modal ──
  const portfolioModal = document.getElementById('portfolioModal');
  const portfolioGrid = document.getElementById('portfolioGrid');
  const portfolioArtistName = document.getElementById('portfolioArtistName');
  const portfolioArtistStyle = document.getElementById('portfolioArtistStyle');
  const portfolioClose = document.getElementById('portfolioClose');

  const artistData = {
    eduardo: {
      name: 'Lucas Andrade',
      style: 'Realismo • Blackwork',
      images: [
        './images/202104072159.jpg',
        './images/202104072186.jpg',
        './images/202104072188.jpg',
        './images/202104072199.jpg',
        './images/202104072218.jpg',
        './images/202104072234.jpg',
        './images/202104072237.jpg',
        './images/202104072238.jpg',
        './images/202104072254.jpg',
        './images/202104072255.jpg'
      ]
    },
    darlon: {
      name: 'Darlon Cigano',
      style: 'Black & Gray • Realismo',
      images: [
        './images/202209220543T.jpg',
        './images/202209220611T.jpg',
        './images/202209220701T.jpg',
        './images/202209220815T.jpg',
        './images/202209220861T.jpg',
        './images/202209220874T.jpg',
        './images/202209220893T.jpg',
        './images/202209220905T.jpg',
        './images/202209220928T.jpg',
        './images/202209220959T.jpg'
      ]
    },
    henrique: {
      name: 'Henrique Kabeca',
      style: 'Blackwork • Comics',
      images: [
        './images/202104072159.jpg',
        './images/202104072186.jpg',
        './images/202104072188.jpg',
        './images/202104072199.jpg',
        './images/202104072218.jpg',
        './images/202104072234.jpg',
        './images/202104072237.jpg',
        './images/202104072238.jpg',
        './images/202104072254.jpg',
        './images/202104072255.jpg',
        './images/202209220543T.jpg',
        './images/202209220611T.jpg'
      ]
    }
  };
  const openPortfolio = (artistKey) => {
    const data = artistData[artistKey];
    if (!data) return;

    if (!portfolioModal || !portfolioGrid || !portfolioArtistName || !portfolioArtistStyle) return;
    portfolioArtistName.textContent = data.name;
    portfolioArtistStyle.textContent = data.style;

    portfolioGrid.innerHTML = data.images.map(src =>
      `<div class="gallery__item" data-lightbox>
        <img src="${src}" alt="${data.name} trabalho" loading="lazy">
      </div>`
    ).join('');

    portfolioGrid.querySelectorAll('[data-lightbox]').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (img) openLightbox(img.src);
      });
    });

    portfolioModal.classList.add('active');
    portfolioModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closePortfolio = () => {
    portfolioModal.classList.remove('active');
    portfolioModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Delegação de eventos: garante o clique mesmo se os cards forem atualizados.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.artist__view-btn');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    openPortfolio(btn.getAttribute('data-artist'));
  }, true);

  if (portfolioClose) portfolioClose.addEventListener('click', closePortfolio);
  if (portfolioModal) portfolioModal.addEventListener('click', (e) => {
    if (e.target === portfolioModal) closePortfolio();
  });



  // ── Contact Form — Artist Selection (WhatsApp) ──
  document.querySelectorAll('.form__artist-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const form = document.getElementById('contactForm');
      const name = document.getElementById('contactName').value.trim();
      const desc = document.getElementById('contactDesc').value.trim();
      const artistPhone = btn.getAttribute('data-phone');
      const artistName = btn.getAttribute('data-name');

      if (!artistPhone || artistPhone === 'N/A') {
        alert('Perfil fictício para demonstração. O contato será configurado depois.');
        return;
      }

      // Validate
      if (!name || !desc) {
        // Highlight empty fields
        [document.getElementById('contactName'), document.getElementById('contactDesc')].forEach(input => {
          if (!input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            input.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.15)';
            setTimeout(() => {
              input.style.borderColor = '';
              input.style.boxShadow = '';
            }, 2000);
          }
        });
        return;
      }

      // Build WhatsApp message
      let message = `Oi! Meu nome é ${name}.\n\n`;
      message += `Gostaria de agendar uma tattoo com a seguinte ideia:\n${desc}`;

      alert('Link fictício para demonstração. O WhatsApp será configurado depois.');
    });
  });

  // ── Keyboard Shortcuts ──
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('active')) closeLightbox();
      if (portfolioModal.classList.contains('active')) closePortfolio();
    }
  });

  // ── Smooth anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
