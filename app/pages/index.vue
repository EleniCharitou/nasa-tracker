<script setup lang="ts">
const eventStore = useEventStore();
const analyticsStore = useAnalyticsStore();
const currentView = ref<"map" | "list">("map");

onMounted(() => {
  analyticsStore.initAnalytics();
});
</script>

<template>
  <div class="h-screen flex flex-col bg-slate-50 overflow-hidden">
    <AppHeader
      :currentView="currentView"
      @update:view="(v) => (currentView = v)"
    />

    <main class="flex-1 relative overflow-hidden flex flex-col">
      <ClientOnly>
        <InitialScreen
          v-if="
            eventStore.events.length === 0 &&
            !eventStore.loading &&
            !eventStore.error
          "
        />
        <AppLoader v-else-if="eventStore.loading" />
        <AppError v-else-if="eventStore.error" />

        <template v-else>
          <div v-show="currentView === 'map'" class="absolute inset-0">
            <IncidentMap />
          </div>
          <div
            v-show="currentView === 'list'"
            class="absolute inset-0 overflow-auto bg-white"
          >
            <IncidentList />
          </div>
          <Analytics />
        </template>

        <template #fallback>
          <AppLoader />
        </template>
      </ClientOnly>

      <div
        v-if="eventStore.isDemoMode"
        class="absolute bottom-6 left-6 z-[1000] bg-amber-500 text-white px-3 py-1 rounded-full text-[10px] font-black shadow-lg"
      >
        DEMO MODE
      </div>
    </main>

    <IncidentModal />
  </div>
</template>
