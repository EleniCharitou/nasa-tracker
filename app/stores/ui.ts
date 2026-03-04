export const useUiStore = defineStore("ui", {
  state: () => ({
    selectedEventId: null as string | null,
    sortOrder: "newest" as "newest" | "oldest",
    isAnalyticsOpen: false,
    currentView: "map" as "map" | "list",
    isModalOpen: false,
  }),

  getters: {
    selectedEvent: (state) => {
      if (!state.selectedEventId) return null;
      const eventStore = useEventStore();
      return (
        eventStore.events.find((e) => e.id === state.selectedEventId) || null
      );
    },
  },

  actions: {
    selectEvent(id: string | null) {
      this.selectedEventId = id;
      if (id) {
        const analyticsStore = useAnalyticsStore();
        analyticsStore.trackClick(id);
      }
    },

    toggleSort() {
      this.sortOrder = this.sortOrder === "newest" ? "oldest" : "newest";
    },

    openModal() {
      this.isModalOpen = true;
    },

    closeModal() {
      this.isModalOpen = false;
    },

    resetUI() {
      this.selectedEventId = null;
      this.isAnalyticsOpen = false;
      this.currentView = "map";
    },
  },
});
