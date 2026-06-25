document.addEventListener("DOMContentLoaded", function () {
  const burgerButton = document.querySelector("[data-header-burger]");
  const burgerMenu = document.querySelector("[data-header-menu]");
  const burgerCloser = document.querySelector(".menu__closer");

  const header = document.querySelector(".header");
  const overlay = document.querySelector(".header__overlay");

  const searchBtn = document.querySelector(".header__search-btn");
  const searchBox = document.querySelector(".header__inputholder-search");
  const crossIcon = document.querySelector(".header__cross-icon");

  const searchIconOpen = document.querySelector(".search-btn-open");
  const searchIconClose = document.querySelector(".search-btn-close");

  const menuLinks = document.querySelectorAll(".menu .nav__link");

  function openBurger() {
    burgerButton.classList.add("burger--open");
    burgerMenu.classList.add("vis");
    header.classList.add("menu-open");
    overlay.classList.add("vis");
    disableScrolling();
  }

  function closeBurger() {
    burgerButton.classList.remove("burger--open");
    burgerMenu.classList.remove("vis");
    header.classList.remove("menu-open");
    overlay.classList.remove("vis");
    enableScrolling();
  }

  if (burgerButton) {
    burgerButton.addEventListener("click", () => {
      if (searchBox?.classList.contains("active")) {
        searchBox.classList.remove("active");
        searchIconOpen.style.display = "block";
        searchIconClose.style.display = "none";
      }

      burgerButton.classList.contains("burger--open")
        ? closeBurger()
        : openBurger();
    });
  }

  if (burgerCloser) {
    burgerCloser.addEventListener("click", closeBurger);
  }

  if (overlay) {
    overlay.addEventListener("click", closeBurger);
  }

  if (menuLinks.length) {
    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeBurger();
      });
    });
  }

  if (searchBtn && searchBox) {
    searchBtn.addEventListener("click", () => {
      searchBox.classList.toggle("active");

      if (searchBox.classList.contains("active")) {
        closeBurger();
        searchIconOpen.style.display = "none";
        searchIconClose.style.display = "block";
      } else {
        searchIconOpen.style.display = "block";
        searchIconClose.style.display = "none";
      }
    });
  }

  if (crossIcon && searchBox) {
    crossIcon.addEventListener("click", () => {
      searchBox.classList.remove("active");
      searchIconOpen.style.display = "block";
      searchIconClose.style.display = "none";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".header");

  function toggleHeaderColor() {
    if (window.scrollY > 100) {
      header.classList.add("header--white");
    } else {
      header.classList.remove("header--white");
    }
  }

  window.addEventListener("scroll", toggleHeaderColor);
});

document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('.inputholder__input.header__search');
  const searchResult = document.querySelector('.search-result');

  if (input && searchResult) {
    input.addEventListener('focus', () => {
      searchResult.classList.add('active');
    });

    document.addEventListener('click', (e) => {
      const isClickInsideInput = input.contains(e.target);
      const isClickInsideResults = searchResult.contains(e.target);

      if (!isClickInsideInput && !isClickInsideResults) {
        searchResult.classList.remove('active');
      }
    });
  }
});

