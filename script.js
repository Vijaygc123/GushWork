// ==========================
// STICKY HEADER
// ==========================

const stickyHeader =
  document.getElementById("stickyHeader");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    stickyHeader.classList.add("show");
  } else {
    stickyHeader.classList.remove("show");
  }

});

// ==========================
// MOBILE MENU
// ==========================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
  });
}

// ==========================
// CAROUSEL
// ==========================

const images = [
  "assests/images/hero1.jpg",
  "assests/images/hero2.jpg",
  "assests/images/hero3.jpg"
];

let currentIndex = 0;

const mainImage =
  document.getElementById("mainImage");

const thumbs =
  document.querySelectorAll(".thumb");

function updateImage(index) {

  currentIndex = index;

  mainImage.src = images[index];

  thumbs.forEach((thumb) => {
    thumb.classList.remove("active");
  });

  thumbs[index].classList.add("active");

}

thumbs.forEach((thumb, index) => {

  thumb.addEventListener("click", () => {
    updateImage(index);
  });

});

const nextBtn =
  document.getElementById("nextBtn");

const prevBtn =
  document.getElementById("prevBtn");

if (nextBtn) {

  nextBtn.addEventListener("click", () => {

    currentIndex =
      (currentIndex + 1) % images.length;

    updateImage(currentIndex);

  });

}

if (prevBtn) {

  prevBtn.addEventListener("click", () => {

    currentIndex =
      (currentIndex - 1 + images.length)
      % images.length;

    updateImage(currentIndex);

  });

}

// ==========================
// IMAGE ZOOM
// ==========================

const zoomPreview =
  document.getElementById("zoomPreview");

if (mainImage && zoomPreview) {

  mainImage.addEventListener("mousemove", (e) => {

    zoomPreview.style.display = "block";

    const rect =
      mainImage.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xPercent =
      (x / rect.width) * 100;

    const yPercent =
      (y / rect.height) * 100;

    zoomPreview.style.backgroundImage =
      `url(${mainImage.src})`;

    zoomPreview.style.backgroundSize = "200%";

    zoomPreview.style.backgroundPosition =
      `${xPercent}% ${yPercent}%`;

  });

  mainImage.addEventListener("mouseleave", () => {

    zoomPreview.style.display = "none";

  });

}

// ==========================
// FAQ
// ==========================

const faqItems =
  document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {

  const question =
    item.querySelector(".faq-question");

  const icon =
    item.querySelector(".faq-icon");

  question.addEventListener("click", () => {

    const isActive =
      item.classList.contains("active");

    faqItems.forEach((faq) => {

      faq.classList.remove("active");

      const faqIcon =
        faq.querySelector(".faq-icon");

      if (faqIcon) {
        faqIcon.innerHTML = "▼";
      }

    });

    if (!isActive) {

      item.classList.add("active");

      if (icon) {
        icon.innerHTML = "▲";
      }

    }

  });

});

// ==========================
// MODALS
// ==========================

const downloadModal =
  document.getElementById("downloadModal");

const quoteModal =
  document.getElementById("quoteModal");

const downloadBtns =
  document.querySelectorAll(".download-btn");

const closeDownloadModal =
  document.getElementById("closeDownloadModal");

const closeQuoteModal =
  document.getElementById("closeQuoteModal");

// ==========================
// OPEN DOWNLOAD MODAL
// ==========================

if (downloadBtns.length) {
  downloadBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (downloadModal) {
        downloadModal.classList.remove("hidden");
      }
    });
  });
}

// ==========================
// OPEN QUOTE MODAL
// ==========================

const quoteButtons =
  document.querySelectorAll(".primary-btn");

quoteButtons.forEach((btn) => {

  if (
    btn.innerText.toLowerCase().includes("quote")
  ) {

    btn.addEventListener("click", () => {

      if (quoteModal) {
        quoteModal.classList.remove("hidden");
      }

    });

  }

});

// ==========================
// CATALOGUE BUTTON MODAL
// ==========================

const catalogueBtn =
  document.querySelector(".catalog-form .primary-btn");

if (catalogueBtn) {

  catalogueBtn.addEventListener("click", () => {

    if (downloadModal) {
      downloadModal.classList.remove("hidden");
    }

  });

}

// ==========================
// CLOSE MODALS
// ==========================

if (closeDownloadModal) {

  closeDownloadModal.addEventListener("click", () => {

    downloadModal.classList.add("hidden");

  });

}

if (closeQuoteModal) {

  closeQuoteModal.addEventListener("click", () => {

    quoteModal.classList.add("hidden");

  });

}

// ==========================
// OUTSIDE CLICK CLOSE
// ==========================

window.addEventListener("click", (e) => {

  if (e.target === downloadModal) {
    downloadModal.classList.add("hidden");
  }

  if (e.target === quoteModal) {
    quoteModal.classList.add("hidden");
  }

});

// ==========================
// ESC KEY CLOSE
// ==========================

document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {

    if (downloadModal) {
      downloadModal.classList.add("hidden");
    }

    if (quoteModal) {
      quoteModal.classList.add("hidden");
    }

  }

});