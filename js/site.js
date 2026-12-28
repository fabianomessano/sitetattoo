/* Messano Tattoo — interações próprias */
(() => {
  const artists = {
    eduardo: {name:"Lucas Andrade", style:"Realismo • Blackwork", images:["202104072159.jpg","202104072186.jpg","202104072188.jpg","202104072199.jpg","202104072218.jpg","202104072234.jpg","202104072237.jpg","202104072238.jpg","202104072254.jpg","202104072255.jpg"]},
    darlon: {name:"Darlon Cigano", style:"Black & Gray • Realismo", images:["202209220543T.jpg","202209220611T.jpg","202209220701T.jpg","202209220815T.jpg","202209220861T.jpg","202209220874T.jpg","202209220893T.jpg","202209220905T.jpg","202209220928T.jpg","202209220959T.jpg"]},
    henrique: {name:"Henrique Kabeca", style:"Blackwork • Comics", images:["202104072159.jpg","202104072186.jpg","202104072188.jpg","202104072199.jpg","202104072218.jpg","202104072234.jpg","202104072237.jpg","202104072238.jpg","202104072254.jpg","202104072255.jpg","202209220543T.jpg","202209220611T.jpg"]}
  };
  const ready = () => {
    const modal=document.getElementById("portfolioModal"), grid=document.getElementById("portfolioGrid");
    const title=document.getElementById("portfolioArtistName"), style=document.getElementById("portfolioArtistStyle");
    const lightbox=document.getElementById("lightbox"), lightboxImg=document.getElementById("lightboxImg");
    const closeGallery=()=>{modal.classList.remove("active");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";};
    const closeLightbox=()=>{lightbox.classList.remove("active");lightboxImg.removeAttribute("src");document.body.style.overflow="";};
    document.addEventListener("click",e=>{
      const trigger=e.target.closest(".artist__view-btn");
      if(trigger){
        const artist=artists[trigger.dataset.artist]; if(!artist)return;
        title.textContent=artist.name; style.textContent=artist.style; grid.replaceChildren();
        artist.images.forEach(file=>{
          const button=document.createElement("button"); button.type="button"; button.className="gallery__item";
          const img=document.createElement("img"); img.loading="lazy"; img.alt=artist.name+" — trabalho"; img.src="./images/"+file;
          button.appendChild(img); grid.appendChild(button);
        });
        modal.classList.add("active");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
      }
      if(e.target.closest("#portfolioGrid .gallery__item")){
        const img=e.target.closest(".gallery__item").querySelector("img");
        lightboxImg.src=img.src;lightbox.classList.add("active");document.body.style.overflow="hidden";
      }
      if(e.target.closest("#portfolioClose") || e.target===modal) closeGallery();
      if(e.target.closest("#lightboxClose") || e.target===lightbox) closeLightbox();
    });
    document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(lightbox.classList.contains("active"))closeLightbox();else if(modal.classList.contains("active"))closeGallery();}});
    document.querySelectorAll(".artist").forEach(el=>el.classList.add("visible"));
    document.querySelectorAll(".section__label-bar,.contact__form-side,.contact__info-side,.studio__content").forEach(el=>el.classList.add("visible"));
    const form=document.getElementById("contactForm");
    document.querySelectorAll(".form__artist-btn").forEach(btn=>btn.addEventListener("click",()=>{
      const name=document.getElementById("contactName"),desc=document.getElementById("contactDesc");
      if(!name.value.trim()||!desc.value.trim()){form.reportValidity();return;}
      const old=form.querySelector(".form__notice"); if(old)old.remove();
      const notice=document.createElement("p");notice.className="form__notice";
      notice.textContent="Solicitação preparada para "+btn.dataset.name+". Configure o número de WhatsApp para ativar o envio.";
      form.appendChild(notice);
    }));
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
      const target=document.querySelector(a.getAttribute("href"));if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth"});}
    }));
    const preloader=document.getElementById("preloader"); if(preloader)preloader.classList.add("hidden");
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});else ready();
})();