(() => {
      const areaCenter = [-1.4070797, 37.170786];
      const fallback = document.getElementById("mapFallback");
      if (typeof L === "undefined") {
        if (fallback) fallback.classList.remove("hidden");
        return;
      }
      const map = L.map("muthwaniAreaMap", { scrollWheelZoom: false }).setView(areaCenter, 13);
      const layer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap"
      });
      layer.on("tileerror", () => {
        if (fallback) fallback.classList.remove("hidden");
      });
      layer.addTo(map);
      L.circle(areaCenter, {
        radius: 5000,
        color: "#f0b90b",
        fillColor: "#f0b90b",
        fillOpacity: 0.14
      }).addTo(map);
    })();