<script setup lang="ts">
const eventStore = useEventStore();
const uiStore = useUiStore();
const { formatDate } = useFormatters();
</script>

<template>
  <div class="p-4 sm:p-8 max-w-6xl mx-auto">
    <div class="flex justify-between items-end mb-6">
      <div>
        <h2 class="text-2xl font-bold text-slate-900">Incident Feed</h2>
        <p class="text-slate-500 text-sm">Natural events tracking</p>
      </div>
      <div class="text-right">
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest"
          >Total Results</span
        >
        <p class="text-xl font-mono font-bold text-blue-600">
          {{ eventStore.filteredAndSortedEvents.length }}
        </p>
      </div>
    </div>

    <div
      class="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden"
    >
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr
              class="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase tracking-widest font-bold"
            >
              <th class="px-6 py-4">Incident Title</th>
              <th class="px-6 py-4">Category</th>
              <th
                class="px-6 py-4 cursor-pointer hover:text-blue-600 transition-colors group select-none"
                @click="uiStore.toggleSort()"
              >
                <div class="flex items-center gap-2">
                  <span>Date (latest)</span>

                  <button
                    class="text-xl font-black inline-block transition-transform duration-300 focus:ring-1"
                    aria-label="Toggle sorting date order"
                    :class="
                      uiStore.sortOrder === 'newest' ? 'rotate-0' : 'rotate-180'
                    "
                  >
                    ↓
                  </button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr
              v-for="event in eventStore.filteredAndSortedEvents"
              :key="event.id"
              @click="
                () => {
                  uiStore.selectEvent(event.id);
                  uiStore.openModal();
                }
              "
              class="hover:bg-blue-50/50 cursor-pointer transition-colors group"
              :class="
                uiStore.selectedEventId === event.id
                  ? 'bg-blue-100 border-l-4 border-l-blue-600'
                  : 'hover:bg-slate-50'
              "
            >
              <td class="px-6 py-4">
                <div
                  class="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors"
                >
                  {{ event.title }}
                </div>
                <div class="text-xs text-slate-400 mt-1 sm:hidden">
                  {{ event.categories[0]?.title }}
                </div>
              </td>
              <td class="px-6 py-4">
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200"
                >
                  {{ event.categories[0]?.title }}
                </span>
              </td>
              <td
                class="px-6 py-4 text-sm font-medium text-slate-500 italic font-mono"
              >
                {{ formatDate(event.geometries?.at(-1)?.date) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="eventStore.filteredAndSortedEvents.length === 0"
        class="py-20 text-center"
      >
        <div class="text-4xl mb-3 text-slate-300">🔍</div>
        <p class="text-slate-500 font-medium">
          No incidents found in this category.
        </p>
      </div>
    </div>
  </div>
</template>
