<script setup lang="ts">
defineProps(["error"]);
const handleError = () => clearError({ redirect: "/" });
</script>

<template>
  <div
    class="flex flex-col items-center justify-center h-screen text-center p-6"
  >
    <h1 class="text-9xl font-black text-slate-200">{{ error.statusCode }}</h1>
    <p class="text-2xl font-bold mt-4">Oops! Something went wrong.</p>
    <button
      @click="handleError"
      class="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl focus:ring-1"
    >
      Back to Home
    </button>
  </div>
</template>
