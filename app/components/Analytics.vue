<script setup lang="ts">
const uiStore = useUiStore();
const analyticsStore = useAnalyticsStore();
const { truncateText } = useFormatters();
</script>

<template>
  <div
    class="fixed right-0 bottom-0 h-fit w-80 bg-white shadow-[-10px_-10px_30px_rgba(0,0,0,0.15)] z-[2001] transition-transform duration-500 ease-in-out border-l border-t border-slate-200 rounded-tl-3xl"
    :class="uiStore.isAnalyticsOpen ? 'translate-x-0' : 'translate-x-full'"
  >
    <button
      @click="uiStore.isAnalyticsOpen = !uiStore.isAnalyticsOpen"
      class="absolute -left-[52px] bottom-1/2 translate-y-1/2 bg-slate-900 text-white px-3 py-4 rounded-l-2xl shadow-2xl hover:bg-blue-600 focus:ring-1 flex items-center group transition-colors"
      aria-label="Toggle analytics panel"
    >
      <div class="flex flex-col items-center gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="3"
          stroke="currentColor"
          class="w-4 h-4 transition-transform duration-500"
          :class="uiStore.isAnalyticsOpen ? 'rotate-0' : 'rotate-180'"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>
        <span
          class="font-black text-[10px] tracking-[0.2em] [writing-mode:vertical-rl] rotate-180"
        >
          ANALYTICS
        </span>
      </div>
    </button>
    <div class="p-6 h-full flex flex-col">
      <div class="flex justify-between items-center mb-6">
        <h3
          class="font-bold text-slate-900 text-md tracking-tight whitespace-nowrap"
        >
          Top 5 clicked incidents
        </h3>

        <div class="flex items-center gap-3">
          <button
            @click="analyticsStore.resetAnalytics()"
            class="flex items-center gap-1.5 px-2 py-1 bg-slate-300 hover:bg-red-50 text-slate-600 hover:text-red-600 focus:ring-1 rounded-md transition-colors group/btn"
            title="Reset Analytics"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2.5"
              stroke="currentColor"
              class="w-3.5 h-3.5 group-active/btn:rotate-180 transition-transform duration-300"
              aria-label="Reset analytics icon"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            <span class="text-[10px] font-bold uppercase tracking-wider"
              >Reset</span
            >
          </button>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto min-h-[220px]">
        <div class="border border-slate-100 rounded-xl shadow-sm bg-white">
          <table
            v-if="analyticsStore.topIncidents.length > 0"
            class="w-full text-left border-collapse"
          >
            <thead
              class="bg-slate-50 text-xs uppercase text-slate-400 font-bold border-b border-slate-100"
            >
              <tr>
                <th class="px-3 py-2.5 w-6">#</th>
                <th class="px-2 py-2.5">Incident</th>
                <th class="px-3 py-2.5 text-right">Clicks</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              <tr
                v-for="(item, index) in analyticsStore.topIncidents"
                :key="item.id"
                class="text-[11px] hover:bg-slate-50 transition-colors"
              >
                <td class="px-3 py-3.5 font-bold text-blue-500">
                  {{ index + 1 }}
                </td>
                <td
                  class="px-2 py-3.5 font-semibold text-slate-700 leading-tight"
                >
                  <div class="truncate max-w-[120px]">
                    {{ truncateText(item.title, 25) }}
                  </div>
                </td>
                <td
                  class="px-3 py-3.5 text-right font-mono font-bold text-slate-900"
                >
                  {{ item.count }}
                </td>
              </tr>
            </tbody>
          </table>

          <div
            v-else
            class="py-12 text-center flex flex-col items-center gap-2"
          >
            <span class="text-2xl opacity-20">📊</span>
            <p class="text-md text-slate-400 font-medium">
              No clicked incidents yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
