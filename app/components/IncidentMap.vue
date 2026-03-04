<script setup lang="ts">
const eventStore = useEventStore();
const uiStore = useUiStore();
const mapContainer = ref<HTMLElement | null>(null);
let map: any = null;
let markersLayer: any = null;

watch(
  [() => eventStore.filteredAndSortedEvents, () => uiStore.selectedEventId],
  async ([newEvents, newSelection]) => {
    if (!map) return;

    const L = await import("leaflet");
    // If the selected event is no longer in the filtered list, clear selection
    if (newEvents.length === 0) {
      map.setView([20, 0], 2);
    }
    renderMarkers(L);
  },
  { deep: true },
);

const initMap = async () => {
  if (!import.meta.client || !mapContainer.value) return;

  if (map) {
    map.remove();
    map = null;
  }

  const L = await import("leaflet");
  import("leaflet/dist/leaflet.css");
  if (!mapContainer.value) return;

  try {
    map = L.map(mapContainer.value, {
      worldCopyJump: true,
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxBounds: [
        [-90, -180],
        [90, 180],
      ], // Prevents scrolling into gray void
      zoomControl: false,
    });

    L.control.zoom({ position: "topleft" }).addTo(map);

    L.tileLayer(
      "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
      {
        attribution: "&copy; OpenStreetMap",
        noWrap: true,
        bounds: [
          [-90, -180],
          [90, 180],
        ],
      },
    ).addTo(map);

    markersLayer = L.layerGroup().addTo(map);

    // Fix gray areas on map edges when zooming out
    const resizeObserver = new ResizeObserver(() => {
      if (map) map.invalidateSize();
    });
    resizeObserver.observe(mapContainer.value);

    renderMarkers(L);
  } catch (error) {
    console.error("Error initializing map:", error);
  }
};

const handlePopupClick = (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const eventId = target.dataset.openModal;

  if (eventId) {
    uiStore.selectEvent(eventId);
    uiStore.openModal();
  }
};

const renderMarkers = (L: any) => {
  if (!markersLayer || !map) return;
  markersLayer.clearLayers();

  eventStore.filteredAndSortedEvents.forEach((event) => {
    event.geometries?.forEach((point: any) => {
      const [lng, lat] = point.coordinates;
      const isSelected = String(uiStore.selectedEventId) === String(event.id);

      const marker = L.circleMarker([lat, lng], {
        radius: isSelected ? 10 : 6,
        fillColor: isSelected ? "#2563eb" : "#ef4444",
        color: "#fff",
        weight: isSelected ? 3 : 1,
        fillOpacity: 0.9,
      });

      const popupContent = `
        <div class="p-1">
          <div class="font-bold text-slate-900 mb-1">${event.title}</div>
          <button
            data-open-modal="${event.id}"
            class="text-blue-600 hover:underline cursor-pointer"
          >
            View Details
          </button>
        </div>
      `;

      marker.bindPopup(popupContent, { closeButton: false });
      marker.on("click", () => uiStore.selectEvent(event.id));
      marker.addTo(markersLayer);

      if (isSelected) marker.openPopup();
    });
  });
};

onMounted(() => initMap());

onBeforeUnmount(() => {
  if (map) {
    map.off();
    map.remove();
    map = null;
  }
});
</script>

<template>
  <div class="w-full h-full relative bg-slate-100">
    <div
      ref="mapContainer"
      class="w-full h-full z-0"
      @click="handlePopupClick"
    ></div>

    <div
      v-if="
        eventStore.filteredAndSortedEvents.length === 0 && !eventStore.loading
      "
      class="absolute inset-0 z-[1001] flex items-center justify-center pointer-events-none"
    >
      <div
        class="bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-slate-200 pointer-events-auto"
      >
        <p class="text-slate-800 font-bold flex items-center gap-2 text-sm">
          <span>🔍</span> No incidents found in this category.
        </p>
      </div>
    </div>
  </div>
</template>
