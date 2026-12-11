// Photo gallery lightbox and friendly missing-image fallback
(() => {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const caption = document.getElementById("lightboxCaption");
  const close = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-card").forEach(card => {
    const img = card.querySelector("img");
    const fallback = card.querySelector(".photo-fallback");

    img.addEventListener("error", () => {
      fallback.style.display = "flex";
      img.style.display = "none";
    });
    img.addEventListener("load", () => {
      fallback.style.display = "none";
      img.style.display = "block";
    });

    if (img.complete && img.naturalWidth === 0) {
      fallback.style.display = "flex";
      img.style.display = "none";
    }

    card.addEventListener("click", () => {
      if (!img.complete || img.naturalWidth === 0) {
        if (window.showToast) window.showToast(`Hãy thêm ảnh ${card.dataset.image} vào thư mục assets/images.`);
        return;
      }
      image.src = card.dataset.image;
      caption.textContent = card.dataset.caption;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    image.src = "";
  }
  close.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLightbox();
  });
})();
