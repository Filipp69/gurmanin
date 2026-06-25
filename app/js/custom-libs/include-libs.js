document.addEventListener("DOMContentLoaded", function () {
    // Swiper
    if(document.querySelector('[data-swiper="default"]')) {
        let swiper = new Swiper(document.querySelector('[data-swiper="default"]'), {
            spaceBetween: 14,
            slidesPerView: 1,
            updateOnWindowResize: true,
            breakpoints: {
                991: {
                    slidesPerView: 4,
                },
                767: {
                    slidesPerView: 3,
                },
            },
            pagination: {
                el: document.querySelector('[data-swiper-default-pagination]'),
                clickable: true,
            },
        });
    }

    // Modal
    new Modal();

    // Cookie
    const cookieItem = document.querySelector("[data-cookie]");
    if (cookieItem) {
        const cookiePeriod = cookieItem.getAttribute("data-days");
        const cookieDefault = new Cookie(cookieItem, {
            name: "cookie-alert",
            period: cookiePeriod,
        });
    }
})
