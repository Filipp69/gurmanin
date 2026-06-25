(function () {

  function initSwipers() {

    const initSwiper = (selector, breakpoints) => {
      document.querySelectorAll(selector).forEach((swiperEl) => {
        if (swiperEl.classList.contains('swiper-initialized')) return;

        const parent = swiperEl.parentElement;

        const paginationAttr = parent.querySelector('.swiper-pagination')?.dataset.swiperPagination;
        const paginationEl = paginationAttr
          ? parent.querySelector(`[data-swiper-pagination="${paginationAttr}"]`)
          : null;

        const nextBtn = parent.querySelector('[data-swiper-button-next]');
        const prevBtn = parent.querySelector('[data-swiper-button-prev]');
        const controls = parent.querySelector('.swiper-controls');

        const swiper = new Swiper(swiperEl, {
          spaceBetween: 8,
          slidesPerView: 1,
          updateOnWindowResize: true,
          breakpoints,
          ...(paginationEl && {
            pagination: {
              el: paginationEl,
              clickable: true,
            }
          }),
          ...(nextBtn && prevBtn && {
            navigation: {
              nextEl: nextBtn,
              prevEl: prevBtn,
            }
          }),
        });

        const toggleControls = () => {
          if (!controls) return;

          const slidesCount = swiper.slides.length;
          const slidesPerView = swiper.params.slidesPerView === 'auto'
            ? swiper.slidesPerViewDynamic()
            : swiper.params.slidesPerView;

          controls.style.display = slidesCount <= slidesPerView ? 'none' : '';
        };

        toggleControls();
        swiper.on('breakpoint', toggleControls);
        swiper.on('resize', toggleControls);
      });
    };

    if (document.querySelector('[data-swiper="sliderCooperation"]')) {
      initSwiper('[data-swiper="sliderCooperation"]', {
        1280: { slidesPerView: 5, spaceBetween: 0 },
        991: { slidesPerView: 3, spaceBetween: 24 },
        540: { slidesPerView: 2, spaceBetween: 24 },
      });
    }

    if (document.querySelector('[data-swiper="sliderStaff"]')) {
      initSwiper('[data-swiper="sliderStaff"]', {
        1180: { slidesPerView: 4, spaceBetween: 40 },
        767: { slidesPerView: 3, spaceBetween: 24 },
        540: { slidesPerView: 2, spaceBetween: 8 },
      });
    }

    if (document.querySelector('[data-swiper="sliderCertificates"]')) {
      initSwiper('[data-swiper="sliderCertificates"]', {
        1440: { slidesPerView: 3, spaceBetween: 24 },
        1180: { slidesPerView: 2, spaceBetween: 24 },
        920: { slidesPerView: 1, spaceBetween: 24 },
        767: { slidesPerView: 3, spaceBetween: 8 },
        540: { slidesPerView: 2, spaceBetween: 8 },
      });
    }

    if (document.querySelector('[data-swiper="sliderProducts"]')) {

      const mobileBreakpoint = 767;
      const initialVisible = 4;

      const swiperEl = document.querySelector('[data-swiper="sliderProducts"]');

      if (!swiperEl || swiperEl.classList.contains('swiper-initialized-products')) return;
      swiperEl.classList.add('swiper-initialized-products');

      const allSlides = Array.from(swiperEl.querySelectorAll(':scope > .swiper-wrapper > .swiper-slide'));
      const totalSlides = allSlides.length;
      const showMoreBtn = document.querySelector('.products__button');

      const isMobile = window.innerWidth <= mobileBreakpoint;

      const productsSwiper = new Swiper(swiperEl, {
        spaceBetween: 24,
        slidesPerView: isMobile ? totalSlides : 4,
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 24 },
          991: { slidesPerView: 3, spaceBetween: 24 },
          1180: { slidesPerView: 4, spaceBetween: 24 },
        },
        pagination: {
          el: swiperEl.parentElement.querySelector('[data-swiper-pagination="products-pagination"]'),
          clickable: true,
        },
        navigation: {
          nextEl: swiperEl.parentElement.querySelector('[data-swiper-button-next]'),
          prevEl: swiperEl.parentElement.querySelector('[data-swiper-button-prev]'),
        },
      });

      const updateMobileView = () => {

        if (window.innerWidth <= mobileBreakpoint) {

          productsSwiper.allowTouchMove = false;

          allSlides.forEach((slide, i) => {
            slide.style.display = i < initialVisible ? '' : 'none';
          });

          if (showMoreBtn) {
            showMoreBtn.style.display = totalSlides > initialVisible ? 'flex' : 'none';
          }

        } else {

          productsSwiper.allowTouchMove = true;

          allSlides.forEach(slide => (slide.style.display = ''));

          if (showMoreBtn) {
            showMoreBtn.style.display = 'none';
          }
        }

        productsSwiper.update();
      };

      updateMobileView();
      window.addEventListener('resize', updateMobileView);

      if (showMoreBtn) {
        showMoreBtn.addEventListener('click', () => {

          allSlides.forEach(slide => (slide.style.display = ''));
          productsSwiper.allowTouchMove = true;

          showMoreBtn.style.display = 'none';

          productsSwiper.update();
        });
      }
    }

    document.querySelectorAll('[data-swiper="sliderProductInner"]').forEach((swiperEl) => {

      if (swiperEl.classList.contains('swiper-initialized')) return;

      const parent = swiperEl.closest('.card-product');
      const thumbs = parent.querySelector('[data-swiper-thumbs]');
      const thumbImages = thumbs.querySelectorAll('img');

      const paginationEl = parent.querySelector('.swiper-pagination-inner');
      const nextBtn = parent.querySelector('.swiper-button-next-inner');
      const prevBtn = parent.querySelector('.swiper-button-prev-inner');

      const innerSwiper = new Swiper(swiperEl, {
        slidesPerView: 1,
        spaceBetween: 8,
        nested: true,
        breakpoints: {
          540: { slidesPerView: 1 },
        },
        ...(paginationEl && { pagination: { el: paginationEl, clickable: true } }),
        ...(nextBtn && prevBtn && { navigation: { nextEl: nextBtn, prevEl: prevBtn } }),
      });

      const setActive = (index) => {
        thumbImages.forEach(el => el.classList.remove('active'));
        if (thumbImages[index]) thumbImages[index].classList.add('active');
      };

      setActive(0);

      thumbImages.forEach((img, index) => {
        img.addEventListener('click', (e) => {
          e.preventDefault();
          innerSwiper.slideTo(index);
          setActive(index);
        });
      });

      innerSwiper.on('slideChange', () => {
        setActive(innerSwiper.activeIndex);
      });
    });
  }

  if (window.BX) {
    BX.ready(initSwipers);
    BX.addCustomEvent('onAjaxSuccess', initSwipers);
  } else {
    document.addEventListener('DOMContentLoaded', initSwipers);
  }

})();
