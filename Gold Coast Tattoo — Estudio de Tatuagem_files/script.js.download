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

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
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
      name: 'Eduardo Meca',
      style: 'Neo Tradicional • Realismo',
      images: [
        'assets/tattoo-artist-1/cachorro.webp',
        'assets/tattoo-artist-1/macaco.webp',
        'assets/tattoo-artist-1/mulher1.webp',
        'assets/tattoo-artist-1/mulher2.webp',
        'assets/tattoo-artist-1/mulher3.webp',
        'assets/tattoo-artist-1/mulher4.webp',
        'assets/tattoo-artist-1/mulher5.webp',
        'assets/tattoo-artist-1/mulher6.webp',
        'assets/tattoo-artist-1/polvo.webp',
        'assets/tattoo-artist-1/porco.webp',
        'assets/tattoo-artist-1/urso1.webp'
      ]
    },
    darlon: {
      name: 'Darlon Cigano',
      style: 'Black & Gray • Realismo',
      images: [
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.43 (1).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.43 (2).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.43.webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.44 (1).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.44 (2).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.44 (3).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.44 (4).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.44.webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.45 (1).webp',
        'assets/tattoo-artist-2/WhatsApp Image 2026-03-25 at 14.08.45.webp'
      ]
    },
    henrique: {
      name: 'Henrique Kabeca',
      style: 'Blackwork • Comics',
      images: [
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.56.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.57.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.57-2.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.58.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.58-2.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.58-3.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.59.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.15.59-2.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.16.00.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.16.00-2.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.16.02.jpeg',
        'assets/tattoo-artist-3/WhatsApp Image 2026-03-27 at 15.16.04.jpeg'
      ]
    }
  };

  const openPortfolio = (artistKey) => {
    const data = artistData[artistKey];
    if (!data) return;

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
    document.body.style.overflow = 'hidden';
  };

  const closePortfolio = () => {
    portfolioModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.artist__view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const artistKey = btn.getAttribute('data-artist');
      openPortfolio(artistKey);
    });
  });

  portfolioClose.addEventListener('click', closePortfolio);
  portfolioModal.addEventListener('click', (e) => {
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

      const url = `https://wa.me/${artistPhone}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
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
