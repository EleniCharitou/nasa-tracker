import type { EonetEvent } from "~/types";

export const useEventStore = defineStore("events", {
  state: () => ({
    events: [] as EonetEvent[],
    loading: false,
    error: null as string | null,
    retrySeconds: 0,
    isDemoMode: false,
    selectedCategory: "",
  }),

  getters: {
    categories: (state): string[] => {
      if (!state.events.length) return [];
      const all = state.events.flatMap((e) => e.categories.map((c) => c.title));
      return [...new Set(all), "Non existence cat."].sort((a, b) =>
        a.localeCompare(b),
      );
    },

    filteredAndSortedEvents: (state) => {
      const ui = useUiStore();
      let result = [...state.events];

      if (state.selectedCategory) {
        result = result.filter((e) =>
          e.categories.some((c) => c.title === state.selectedCategory),
        );
      }

      return result.sort((a, b) => {
        const dateA = new Date(a.geometries?.at(-1)?.date || 0).getTime();
        const dateB = new Date(b.geometries?.at(-1)?.date || 0).getTime();
        return ui.sortOrder === "newest" ? dateB - dateA : dateA - dateB;
      });
    },
  },

  actions: {
    async fetchEvents() {
      this.loading = true;
      this.error = null;
      this.isDemoMode = false;

      try {
        const data = await $fetch<any>(
          "https://eonet.gsfc.nasa.gov/api/v3/events?limit=250",
          //TESTING MOCKS "https://ab-as-httpstatus-app1.azurewebsites.net/404 | 500 | 503 Countdown(18s)",
          {
            responseType: "json",
            parseResponse: (txt) => {
              try {
                return typeof txt === "string" ? JSON.parse(txt) : txt;
              } catch {
                return txt;
              }
            },
          },
        );
        // In case the data might be nested or direct
        const eventsArray = data?.events || data;

        if (Array.isArray(eventsArray)) {
          this.events = eventsArray.map((event: any) => ({
            ...event,
            geometries: event.geometries ?? event.geometry ?? [],
          }));
        } else {
          throw new Error("API responded but events array was not found");
        }
      } catch (err: any) {
        const statusCode = err.statusCode || err.response?.status || err.status;

        if (!statusCode || statusCode === undefined) {
          this.error = "Network error. Please check your connection.";
          return;
        }
        if (statusCode === 503) {
          this.error =
            "NASA's servers are currently under high demand (503). Retrying soon...";
          const waitTime = err.response?._data?.retry_after || 18;
          this.startRetryCountdown(waitTime);
        } else {
          this.clearRetry();
          throw showError({
            statusCode: statusCode,
            statusMessage:
              statusCode === 404
                ? "The NASA data resource could not be found (404)."
                : "NASA Database Failure.",
            fatal: true,
          });
        }
      } finally {
        this.loading = false;
      }
    },

    loadDemoData() {
      import("~/utils/demoData").then((mod) => {
        this.events = mod.DEMO_EVENTS.events as EonetEvent[];
        this.isDemoMode = true;
        this.error = null;
        this.retrySeconds = 0;
      });
    },

    startRetryCountdown(seconds: number) {
      this.retrySeconds = seconds;
      const timer = setInterval(() => {
        if (this.retrySeconds > 0) this.retrySeconds--;
        else {
          clearInterval(timer);
          if (!this.isDemoMode && this.error) this.fetchEvents();
        }
      }, 1000);
    },

    clearRetry() {
      if (this.retrySeconds) {
        clearInterval(this.retrySeconds);
      }
      this.retrySeconds = 0;
    },

    resetData() {
      this.events = [];
      this.error = null;
      this.isDemoMode = false;
      this.selectedCategory = "";
    },
  },
});
