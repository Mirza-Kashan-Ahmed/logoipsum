// scroll button
const hero = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 70) {
    hero.classList.add("set");
  } else {
    hero.classList.remove("set");
  }
});
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}

const searchBtn = document.getElementById("search-btn");
const searchOverlay = document.getElementById("search-overlay");
const closeBtn = document.getElementById("search-close");

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  searchOverlay.classList.add("show");
});

closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  searchOverlay.classList.remove("show");
});

// Swiper JS
// Culture coverflow slider
const cultureSwiper = new Swiper('.culture-swiper', {
  loop: true,
  centeredSlides: true,
  slidesPerView: 'auto',
  spaceBetween: 16,
  slidesPerView: 3,
  effect: 'slide',
  navigation: {
    nextEl: '.culture-next',
    prevEl: '.culture-prev',
  },
});

// Packages carousel
const packagesSwiper = new Swiper('.packages-swiper', {
  slidesPerView: 'auto',
  spaceBetween: 30,
  loop: true,
  autoplay: {
    delay: 233400,
    disableOnInteraction: false,
  },
});

// Testimonials carousel
const testimonialsSwiper = new Swiper('.testimonials-swiper', {
  slidesPerView: 'auto',
  spaceBetween: 24,
  loop: true,
  autoplay: {
    delay: 434300,
    disableOnInteraction: true,
  },
  pagination: {
    el: '.t-pagination',
    clickable: true,
  }
});

