document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card-certificates[data-modal-open]");
  const modal = document.querySelector('[data-modal="certificates-modal"]');
  const overlay = document.querySelector('[data-overlay]');

  if (!modal || !overlay) return;

  const modalImage = modal.querySelector("img");
  const modalClose = modal.querySelector("[data-modal-close]");

  cards.forEach(card => {
    card.addEventListener("click", () => {
      const imgEl = card.querySelector("img.card-certificates__image");

      if (!imgEl) return;

      modalImage.src = imgEl.src;
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector('[data-modal="video-modal"]');
  if (!modal) return;

  const overlay = document.querySelector("[data-overlay]");
  const closeBtn = modal.querySelector("[data-modal-close]");
  const video = modal.querySelector("video");
  const source = video.querySelector("source");

  function openModal(src) {
    if (src) {
      source.src = src;
      video.load();
      video.play();
    }

    modal.classList.add("active");
    overlay?.classList.add("active");
    video.currentTime = 0;
  }

  function closeModal() {
    modal.classList.remove("active");
    overlay?.classList.remove("active");

    video.pause();
    video.currentTime = 0;
    source.src = "";
    video.load();
  }

  document.querySelectorAll("[data-modal-open='video-modal']").forEach(btn => {
    btn.addEventListener("click", () => {
      const src = btn.dataset.videoSrc;
      openModal(src);
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  overlay?.addEventListener("click", closeModal);
});

