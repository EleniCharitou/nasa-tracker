<script setup lang="ts">
const eventStore = useEventStore();
</script>

<template>
  <div
    class="absolute inset-0 z-40 flex items-center justify-center p-6 bg-slate-50"
  >
    <div
      class="bg-white border shadow-xl p-8 rounded-3xl max-w-md w-full text-center"
    >
      <h2 class="text-2xl font-bold text-slate-900 mb-2">NASA API - Busy</h2>
      <p class="text-slate-600 mb-6">{{ eventStore.error }}</p>

      <div class="bg-blue-50 py-3 rounded-xl mb-6 font-bold text-blue-700">
        Retrying in {{ eventStore.retrySeconds }}s
      </div>

      <div class="grid gap-2">
        <button
          @click="eventStore.fetchEvents()"
          class="py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 focus:ring-1 transition"
        >
          Retry Now
        </button>
        <button
          @click="eventStore.loadDemoData()"
          class="py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 focus:ring-1 transition"
        >
          Use Demo Data
        </button>
      </div>
    </div>
  </div>
</template>
