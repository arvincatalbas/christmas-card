
import { ref, computed } from 'vue'

import {
  christmasSettings,
  defaultGreeting,
  generateSnowflakes
} from '../types/christmas'

import type {
  ChristmasStage,
  ChristmasGreeting
} from '../types/christmas'

export function useChristmas() {

  // Website stage
  const stage = ref<ChristmasStage>('loading')

  // Loading progress
  const progress = ref(0)

  // Envelope state
  const isLetterOpen = computed(
    () => stage.value === 'letter'
  )

  // Christmas music state
  const isMusicPlaying = ref(false)

  // Greeting information
  const greeting = ref<ChristmasGreeting>({
    ...defaultGreeting,
    message: [...defaultGreeting.message]
  })

  // Snowfall
  const snowflakes = ref(
    generateSnowflakes(55)
  )

  // Loading screen
  function startLoading() {
    stage.value = 'loading'
    progress.value = 0

    const interval = setInterval(() => {
      progress.value = Math.min(
        progress.value + 2,
        100
      )

      if (progress.value >= 100) {
        clearInterval(interval)
        stage.value = 'scene'
      }
    }, christmasSettings.loadingDuration / 50)
  }

  // Open envelope
  function openLetter() {
    if (stage.value === 'scene') {
      stage.value = 'letter'
    }
  }

  // Close greeting letter
  function closeLetter() {
    if (stage.value === 'letter') {
      stage.value = 'scene'
    }
  }

  // Toggle Christmas music
  function toggleMusic() {
    isMusicPlaying.value = !isMusicPlaying.value
  }

  // Update recipient
  function updateRecipient(name: string) {
    greeting.value.recipient = name
  }

  // Update message
  function updateMessage(messages: string[]) {
    greeting.value.message = messages
  }

  // Update signature
  function updateSignature(name: string) {
    greeting.value.signature = name
  }

  // Regenerate snowfall
  function refreshSnowfall() {
    snowflakes.value = generateSnowflakes(55)
  }

  return {
    stage,
    progress,
    isLetterOpen,
    isMusicPlaying,
    greeting,
    snowflakes,

    startLoading,
    openLetter,
    closeLetter,
    toggleMusic,
    updateRecipient,
    updateMessage,
    updateSignature,
    refreshSnowfall
  }
}
