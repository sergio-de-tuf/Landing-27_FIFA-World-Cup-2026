const swiper = new Swiper(".swiper", {
  // loop: true,
  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".slider-button-next",
    prevEl: ".slider-button-prev",
  },
});

const menuBtn = document.querySelector(".menu__btn");
const menuList = document.querySelector(".menu__list");
menuBtn.addEventListener("click", () => {
  menuList.classList.toggle("menu__open");
  menuBtn.classList.toggle("btn__menu-open");
});
