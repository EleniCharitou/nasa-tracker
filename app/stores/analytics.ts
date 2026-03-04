export const useAnalyticsStore = defineStore("analytics", {
  state: () => ({
    incidentClicks: {} as Record<string, number>,
  }),

  getters: {
    topIncidents: (state) => {
      const eventStore = useEventStore();
      return Object.entries(state.incidentClicks)
        .map(([id, count]) => ({
          id,
          title:
            eventStore.events.find((e) => e.id === id)?.title ||
            "Unknown Incident",
          count,
        }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    },
  },

  actions: {
    trackClick(eventId: string) {
      this.incidentClicks[eventId] = (this.incidentClicks[eventId] || 0) + 1;
      if (import.meta.client) {
        localStorage.setItem(
          "eonet_analytics",
          JSON.stringify(this.incidentClicks),
        );
      }
    },

    initAnalytics() {
      if (import.meta.client) {
        const saved = localStorage.getItem("eonet_analytics");
        if (saved) this.incidentClicks = JSON.parse(saved);
      }
    },

    resetAnalytics() {
      this.incidentClicks = {};
      if (import.meta.client) localStorage.removeItem("eonet_analytics");
    },
  },
});
