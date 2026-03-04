<script setup lang="ts">
const eventStore = useEventStore();
</script>

<template>
  <div
    class="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white min-h-[400px]"
  >
    <div
      class="max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 py-16"
    >
      <div class="space-y-2">
        <h2 class="text-4xl font-black text-slate-900 tracking-tight">
          EONET Tracker
        </h2>
        <p class="text-slate-700 text-lg leading-relaxed">
          Access real-time satellite data from NASA to track wildfires, storms,
          and natural events across the globe.
        </p>
      </div>

      <div class="pt-4">
        <button
          @click="eventStore.fetchEvents()"
          class="group relative w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg hover:bg-blue-600 focus:ring-1 transition-all active:scale-95 shadow-xl hover:shadow-blue-200"
        >
          Explore Live Data
          <span
            class="ml-2 group-hover:translate-x-1 transition-transform inline-block"
            >→</span
          >
        </button>

        <p
          class="mt-4 text-xs text-slate-500 font-medium uppercase tracking-widest"
        >
          Powered by NASA Earth Observatory
        </p>
      </div>
    </div>
  </div>
</template>
