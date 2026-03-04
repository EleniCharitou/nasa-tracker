<script setup lang="ts">
const uiStore = useUiStore();
const close = () => uiStore.closeModal();
</script>

<template>
  <Transition name="fade">
    <div
      v-if="uiStore.isModalOpen && uiStore.selectedEvent"
      class="fixed inset-0 z-[2000] flex items-center justify-center p-4"
    >
      <div
        class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        @click="close"
      ></div>

      <div
        class="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl shadow-2xl flex flex-col"
      >
        <div class="p-6 border-b flex justify-between items-start">
          <div>
            <h2 class="text-2xl font-bold text-slate-900 mt-2">
              {{ uiStore.selectedEvent.title }}
            </h2>
          </div>
          <button
            @click="close"
            id="modal-close-btn"
            class="p-2 hover:bg-slate-100 rounded-full transition text-slate-400 hover:text-slate-600 focus:ring-1 text-2xl leading-none"
            aria-label="Close incident modal"
          >
            &times;
          </button>
        </div>

        <div class="p-6 overflow-y-auto space-y-6">
          <h3
            class="text-sm font-bold text-slate-400 uppercase tracking-wider mt-3"
          >
            Category

            <span
              class="text-[12px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-1 rounded"
            >
              {{ uiStore.selectedEvent.categories[0]?.title }}
            </span>
          </h3>
          <div v-if="uiStore.selectedEvent.sources?.length">
            <h3
              class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3"
            >
              Official Sources
            </h3>
            <div class="flex flex-wrap gap-2">
              <a
                v-for="source in uiStore.selectedEvent.sources"
                :key="source.id"
                :href="source.url"
                target="_blank"
                class="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-blue-700 focus:ring-1 rounded-xl text-sm font-medium transition"
              >
                🌐 {{ source.id }}
              </a>
            </div>
          </div>

          <div>
            <h3
              class="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3"
            >
              Geometry Timeline ({{ uiStore.selectedEvent.geometries.length }}
              points)
            </h3>
            <div class="space-y-2">
              <div
                v-for="(geo, index) in uiStore.selectedEvent.geometries"
                :key="index"
                class="flex items-center gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100"
              >
                <div
                  class="w-8 h-8 rounded-full bg-white border flex items-center justify-center text-xs font-bold text-slate-400"
                >
                  {{ index + 1 }}
                </div>
                <div class="flex-1">
                  <p class="text-sm font-semibold text-slate-700">
                    {{ new Date(geo.date).toLocaleString() }}
                  </p>
                  <p class="text-xs text-slate-400 font-mono">
                    {{ geo.coordinates[1] }}, {{ geo.coordinates[0] }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>
