<script setup lang="ts">
const eventStore = useEventStore();

defineProps<{
  currentView: "map" | "list";
}>();

defineEmits(["update:view"]);
</script>

<template>
  <header
    class="bg-white border-b px-6 py-4 flex justify-between items-center z-30 shadow-sm h-20"
  >
    <div
      @click="eventStore.resetData()"
      class="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity active:scale-95"
      title="Return to Initial Screen"
    >
      <span class="text-2xl" aria-label="Earth icon in logo">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#000000"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"></path>
          <path
            d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"
          ></path>
          <path
            d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"
          ></path>
          <circle cx="12" cy="12" r="10"></circle>
        </svg>
      </span>
      <h1 class="font-bold text-lg text-slate-800 hidden sm:block">
        EONET Tracker
      </h1>
    </div>

    <div
      v-if="eventStore.events.length > 0 && !eventStore.error"
      class="flex items-center gap-4 animate-in fade-in duration-300"
    >
      <select
        v-model="eventStore.selectedCategory"
        class="bg-slate-100 border border-slate-200 text-sm font-bold px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-blue-500 transition"
      >
        <option value="">All Categories</option>
        <option v-for="cat in eventStore.categories" :key="cat" :value="cat">
          {{ cat }}
        </option>
      </select>

      <div class="flex bg-slate-100 p-1 rounded-lg border">
        <button
          @click="$emit('update:view', 'map')"
          :class="[
            currentView === 'map'
              ? 'bg-white shadow text-blue-600 focus:ring-1'
              : 'text-slate-500',
            'px-4 py-1.5 rounded-md text-sm font-bold transition',
          ]"
        >
          Map
        </button>
        <button
          @click="$emit('update:view', 'list')"
          :class="[
            currentView === 'list'
              ? 'bg-white shadow text-blue-600 focus:ring-1'
              : 'text-slate-500',
            'px-4 py-1.5 rounded-md text-sm font-bold transition',
          ]"
        >
          List
        </button>
      </div>
    </div>
  </header>
</template>
