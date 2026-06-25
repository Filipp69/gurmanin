document.addEventListener("DOMContentLoaded", () => {
  const mapItems = document.querySelectorAll("[data-map]");
  if (!mapItems.length) return;

  ymaps.ready(() => {
    mapItems.forEach((mapItem) => {
      initMap(mapItem);
    });
  });
});

function isMobile() {
  return window.matchMedia("(max-width: 1024px)").matches;
}

function initMap(mapItem) {
  const mapIcon = mapItem.getAttribute("data-map-icon") || "/img/map-marker.svg";
  const points = mapItem.querySelectorAll(".map-point");
  if (!points.length) return;

  const geoObjects = [];

  points.forEach((pointEl) => {
    const coords = pointEl.getAttribute("data-coords").split(",").map(Number);
    const caption = pointEl.getAttribute("data-caption");

    const placemark = new ymaps.Placemark(
      coords,
      {
        iconContent: caption
          ? `<div class="map__placemark"><span>${caption}</span></div>`
          : false,
      },
      {
        iconLayout: "default#imageWithContent",
        iconImageHref: mapIcon,
        iconImageSize: [42, 50],
        iconImageOffset: [-21, -50],
        iconContentOffset: [0, -25],
      }
    );

    geoObjects.push(placemark);
  });

  let myMap;

  if (geoObjects.length === 1) {
    const center = geoObjects[0].geometry.getCoordinates();

    myMap = new ymaps.Map(mapItem, {
      center,
      zoom: 15,
      controls: [],
    });

    myMap.geoObjects.add(geoObjects[0]);
  } else {
    myMap = new ymaps.Map(mapItem, {
      center: [0, 0],
      zoom: 10,
      controls: [],
    });

    geoObjects.forEach((obj) => myMap.geoObjects.add(obj));

    myMap.setBounds(
      ymaps.geoQuery(geoObjects).getBounds(),
      {
        checkZoomRange: true,
        zoomMargin: 40,
      }
    );
  }

  if (isMobile()) {
    myMap.behaviors.disable("drag");       // не блокирует скролл
    myMap.behaviors.disable("scrollZoom"); // колесо
    // multiTouch оставляем — pinch zoom работает
  }
}
