/* Galeria independente: não depende do script principal do site. */
(() => {
  const initGallery = () => {
    const modal = document.getElementById('portfolioModal');
    const grid = document.getElementById('portfolioGrid');
    const title = document.getElementById('portfolioArtistName');
    const style = document.getElementById('portfolioArtistStyle');
    const close = document.getElementById('portfolioClose');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    if (!modal || !grid || !title || !style) return;

    const artists = {
      eduardo: {
        name: 'Lucas Andrade', style: 'Realismo • Blackwork',
        images: ['202104072159.jpg','202104072186.jpg','202104072188.jpg','202104072199.jpg','202104072218.jpg','202104072234.jpg','202104072237.jpg','202104072238.jpg','202104072254.jpg','202104072255.jpg']
      },
      darlon: {
        name: 'Darlon Cigano', style: 'Black & Gray • Realismo',
        images: ['202209220543T.jpg','202209220611T.jpg','202209220701T.jpg','202209220815T.jpg','202209220861T.jpg','202209220874T.jpg','202209220893T.jpg','202209220905T.jpg','202209220928T.jpg','202209220959T.jpg']
      },
      henrique: {
        name: 'Henrique Kabeca', style: 'Blackwork • Comics',
        images: ['202104072159.jpg','202104072186.jpg','202104072188.jpg','202104072199.jpg','202104072218.jpg','202104072234.jpg','202104072237.jpg','202104072238.jpg','202104072254.jpg','202104072255.jpg','202209220543T.jpg','202209220611T.jpg']
      }
    };

    const openGallery = (key) => {
      const artist = artists[key];
      if (!artist) return;
      title.textContent = artist.name;
      style.textContent = artist.style;
      grid.replaceChildren();
      artist.images.forEach((file) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'gallery__item';
        item.setAttribute('aria-label', 'Ampliar trabalho de ' + artist.name);
        item.innerHTML = '<img loading="lazy" alt="' + artist.name + ' — trabalho" src="./images/' + file + '">';
        grid.appendChild(item);
      });
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeGallery = () => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      if (!lightbox || !lightbox.classList.contains('active')) document.body.style.overflow = '';
    };

    const openImage = (src) => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };
    const closeImage = () => {
      if (!lightbox || !lightboxImg) return;
      lightbox.classList.remove('active');
      lightboxImg.removeAttribute('src');
      if (!modal.classList.contains('active')) document.body.style.overflow = '';
    };

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('.artist__view-btn');
      if (trigger) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openGallery(trigger.getAttribute('data-artist'));
        return;
      }
      const imageButton = event.target.closest('#portfolioGrid .gallery__item');
      if (imageButton) {
        const img = imageButton.querySelector('img');
        if (img) openImage(img.currentSrc || img.src);
      }
    }, true);

    if (close) close.addEventListener('click', closeGallery);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeGallery();
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeImage);
    if (lightbox) lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeImage();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (lightbox && lightbox.classList.contains('active')) closeImage();
        else if (modal.classList.contains('active')) closeGallery();
      }
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGallery, { once: true });
  else initGallery();
})();
