<script setup lang="ts">
import { onMounted } from 'vue'

import LoadingScreen from './components/LoadingScreen.vue'
import ChristmasScene from './components/ChristmasScene.vue'

import { useChristmas } from './compasables/useChristmas.ts'

const {
  stage,
  progress,
  startLoading,
  isLetterOpen,
  snowflakes,
  greeting,
  openLetter,
  closeLetter
} = useChristmas()

onMounted(() => {
  startLoading()
})
</script>

<template>
  <main class="app-container">

    <Transition name="fade" mode="out-in">

      <LoadingScreen 
        v-if="stage === 'loading'"
        :progress="progress"
        key="loading" 
      />

      <ChristmasScene 
        v-else
        :is-letter-open="isLetterOpen"
        :snowflakes="snowflakes"
        :greeting="greeting"
        @open="openLetter"
        @close="closeLetter"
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