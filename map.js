// Leaflet 1.9.4 map. It is created when the Contact view is first shown,
// because a map built inside a hidden section has no size and draws grey tiles.
(() => {
  const areaCenter = [-1.4070797, 37.170786];
  let map;
  window.initMuthwaniMap = () => {
    const fallback = document.getElementById("mapFallback");
    if (typeof L === "undefined") {
      if (fallback) fallback.classList.remove("hidden");
      return;
    }
    if (map) { map.invalidateSize(); return; }
    map = L.map("muthwaniAreaMap", { scrollWheelZoom: false });
    const layer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    });
    layer.on("tileerror", () => { if (fallback) fallback.classList.remove("hidden"); });
    layer.addTo(map);
    // Frame the 5 km zone first, then draw it
    map.fitBounds(L.latLng(areaCenter).toBounds(10000), { padding: [12, 12] });
    L.circle(areaCenter, {
      radius: 5000, color: "#f0b90b", fillColor: "#f0b90b", fillOpacity: 0.14
    }).addTo(map);
  };
})();