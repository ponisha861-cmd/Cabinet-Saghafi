const slides = document.querySelectorAll(".hero-slide");
const dotsContainer = document.querySelector(".hero-dots");
const nextButton = document.querySelector(".hero-arrow.next");
const prevButton = document.querySelector(".hero-arrow.prev");

let currentSlide = 0;
let sliderTimer;

slides.forEach((slide, index) => {
  const dot = document.createElement("button");

  dot.className = "hero-dot";
  dot.setAttribute("aria-label", `رفتن به اسلاید ${index + 1}`);

  dot.addEventListener("click", () => {
    showSlide(index);
    restartTimer();
  });

  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll(".hero-dot");

function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function restartTimer() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, 10000);
}

nextButton.addEventListener("click", () => {
  nextSlide();
  restartTimer();
});

prevButton.addEventListener("click", () => {
  prevSlide();
  restartTimer();
});

showSlide(0);
restartTimer();

// کشیدن اسلایدر با انگشت در موبایل
// اگر جهت برعکس بود، SWIPE_DIRECTION را از 1 به -1 تغییر بده
(function () {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const SWIPE_DIRECTION = 1;   // سایت راست‌چین است: کشیدن به راست = اسلاید بعدی
  const MIN_DISTANCE = 50;     // حداقل کشیدن (پیکسل)

  let startX = 0;
  let startY = 0;
  let tracking = false;

  slider.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    },
    { passive: true }
  );

  slider.addEventListener(
    "touchend",
    (e) => {
      if (!tracking) return;
      tracking = false;

      const touch = e.changedTouches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      // فقط حرکت افقی؛ اسکرول عمودی صفحه کاری به اسلایدر ندارد
      if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;

      if (dx * SWIPE_DIRECTION > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      restartTimer();
    },
    { passive: true }
  );

  slider.addEventListener("touchcancel", () => {
    tracking = false;
  });
})();

// فیلتر دسته‌بندی و صفحه‌بندی گالری نمونه‌کارها
const filterButtons = document.querySelectorAll(".nav-n > div");
const gallery = document.querySelector(".gallery");
const galleryCards = Array.from(document.querySelectorAll(".gallery-card"));
const prevPageButton = document.querySelector("#gallery-prev");
const nextPageButton = document.querySelector("#gallery-next");
const pageInfo = document.querySelector("#gallery-page-info");
const cardsPerPage = 6;
let selectedCategory = "all";
let currentPage = 1;

function getFilteredCards() {
  return galleryCards.filter(
    (card) =>
      selectedCategory === "all" || card.classList.contains(selectedCategory),
  );
}

function renderGallery(animate = true) {
  const filteredCards = getFilteredCards();

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCards.length / cardsPerPage)
  );

  currentPage = Math.min(currentPage, totalPages);

  const firstIndex = (currentPage - 1) * cardsPerPage;

  const visibleCards = new Set(
    filteredCards.slice(firstIndex, firstIndex + cardsPerPage)
  );

  galleryCards.forEach((card) => {
    const shouldShow = visibleCards.has(card);

    card.classList.remove("animate");
    card.classList.toggle("hide", !shouldShow);

    if (shouldShow && animate) {
      void card.offsetWidth;
      card.classList.add("animate");
    }
  });

  pageInfo.textContent = `صفحه ${currentPage} از ${totalPages}`;

  const isAllSelected = selectedCategory === "all";

  prevPageButton.disabled = !isAllSelected || currentPage === 1;
  nextPageButton.disabled = !isAllSelected || currentPage === totalPages;

  // دکمه‌ها همیشه نمایش داده شوند
  document.querySelector(".gallery-pagination").hidden = false;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    if (button.classList.contains("modern")) {
      selectedCategory = "modern";
    } else if (button.classList.contains("Classic")) {
      selectedCategory = "classic";
    } else if (button.classList.contains("Neo-Classic")) {
      selectedCategory = "neoclassic";
    } else {
      selectedCategory = "all";
    }

    currentPage = 1;
    renderGallery(true);
  });
});

prevPageButton.addEventListener("click", () => {
  if (selectedCategory === "all" && currentPage > 1) {
    currentPage--;
    renderGallery(true);
  }
});

nextPageButton.addEventListener("click", () => {
  const totalPages = Math.ceil(
    getFilteredCards().length / cardsPerPage
  );

  if (selectedCategory === "all" && currentPage < totalPages) {
    currentPage++;
    renderGallery(true);
  }
});

document.querySelector(".nav-n .All")?.classList.add("active");
renderGallery(false);


// منوی همبرگری موبایل
const mobileMenuButton = document.querySelector(".mobile-menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (mobileMenuButton && mainNav) {

    mobileMenuButton.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("open");

        mobileMenuButton.classList.toggle("open", isOpen);

        mobileMenuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

    });

    // بستن منو بعد از انتخاب لینک
    mainNav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");
            mobileMenuButton.classList.remove("open");

            mobileMenuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    // بستن منو با کلید Escape
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            mainNav.classList.remove("open");
            mobileMenuButton.classList.remove("open");

            mobileMenuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}
