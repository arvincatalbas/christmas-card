<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

import LoadingScreen from './components/LoadingScreen.vue'
import ChristmasScene from './components/ChristmasScene.vue'

const isLoading = ref(true)

let LoadingTimer: ReturnType<typeof setTimeout>

onMounted(() => {
  loadingTimer = setTimeout(() => {
    isLoading.value = false
  }, 3000)
})

onUnmounted(() => {
  clearTimeout(loadingTimer)
})
</script>

<template>
  <main class="app-container">
    <Transition name="fade" mode="out-in">
      <LoadingScreen 
        v-if="isLoading" 
        key="loading" 
      />

      <ChristmasScene 
        v-else 
        key="christmas" 
      />
    </Transition>
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  min-width: 320px;
  min-height: 100%;
}

.app-container {
  min-height: 100vh;
  overflow: hidden;
  background: #07182a;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.8s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>