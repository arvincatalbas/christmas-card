<script setup lang="ts">
import { ref, onUnmounted } from 'vue'

const audio = ref <HTMLAudioElement | null>(null)

const isPlaying = ref(false)
const volume = ref(0.4)
const hasError = ref(false)

async function toggleMusic() {
    if (!audio.value) return

    if (isPlaying.value) {
        audio.value.pause()
        isPlaying.value = false
        return
    }

    try {
        audio.value.volume = volume.value
        await audio.value.play()

        isPlaying.value = true
        hasError.value = false
    } catch (error) {
        console.error('Unable to play Christmas music:', error)
        hasError.value = true
        isPlaying.value = false
    }
}

function updateVolume() {
    if (audio.value) {
        audio.value.volume = volume.value
    }
}

function handlePause() {
    isPlaying.value = false
}

function handleEnded() {
    isPlaying.value = false
}

onUnmounted(() => {
    if (audio.value) {
        audio.value.pause()
    }
})
</script>

<template>
    <div class="music-player">

        <audio 
            ref="audio"
            src="/sounds/Winter-Long-Version(chosic.com).mp3"
            loop
            preload="none"
            @pause="handlePause"
            @ended="handleEnded"
            @error="hasError = true"
        ></audio>

        <!-- Music toggle button -->
        <button 
            class="music-button"
            :class="{ playing: isPlaying }"
            @click="toggleMusic"
            :aria-label="isPlaying ? 'Pause Christmas music' : 'Play Christmas music'"
            :title="isPlaying ? 'Pause music' : 'Play music'"
        >
            <span v-if="isPlaying" class="music-icon">♫</span>
            <span v-else class="music-icon">♪</span>

            <span class="music-ripple"></span>
        </button>

        <!-- Music Information -->
        <div class="music-info">
            <span class="music-status">
                {{ isPlaying ? 'Now Playing' : 'Music Off' }}
            </span>

            <span class="music-name">
                Christmas Melody
            </span>
        </div>

        <!-- Volume Control -->
        <div class="volume-control">
            <span>🔊</span>

            <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.05" 
                v-model.number="volume"
                @input="updateVolume"
                aria-label="Music volume"
            />
        </div>

        <p v-if="hasError" class="music-error">
            Unable to load music. Check your audio file.
        </p>
        
    </div>
</template>

<style scoped>
.music-player {
    position: fixed;
    top: 25px;
    left: 25px;
    right: auto;
    z-index: 1000;

    display: flex;
    align-items: center;
    gap: 12px;

    padding: 10px 16px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 50px;

    background: rgba(5, 20, 38, 0.75);
    backdrop-filter: blur(12px);

    color: white;
}

.music-button {
    position: relative;
    width: 45px;
    height: 45px;

    display: grid;
    place-items: center;

    border: 1px solid #e7c878;
    border-radius: 50%;

    background: #8c1d2c;
    color: white;
    cursor: pointer;
    transition: 0.3s ease;
}

.music-button:hover {
    transform: scale(1.1);
    background: #b72c3d;
}

.music-icon {
    font-size: 25px;
}

.music-button.playing .music-icon {
    animation: musicBounce 0.7s infinite alternate;
}

.music-ripple {
    position: absolute;
    inset: -5px;
    border: 1px solid #e7c878;
    border-radius: 50%;
    opacity: 0;
}

.music-button.playing .music-ripple {
    animation: ripple 1.5s infinite;
}

.music-info {
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.music-status {
    font-size: 11px;
    color: #e7c878;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.music-name {
    font-size: 13px;
    font-weight: 600;
}

.volume-control {
    display: flex;
    align-items: center;
    gap: 7px;
    padding-left: 10px;
    border-left: 1px solid #ffffff35;
}

.volume-control input {
    width: 65px;
    accent-color: #e7c878;
    cursor: pointer;
}

.music-error {
    position: absolute;
    top: 55px;
    right: 0;
    width: 220px;
    color: #ff9999;
    font-size: 11px;
}

@keyframes musicBounce {
    from {
        transform: translateY(2px)
    }
    100% {
        transform: translateY(-3px);
        opacity: 0;
    }
}

@keyframes ripple {
    from {
        transform: scale(1);
        opacity: 0.7;
    }

    to {
        transform: scale(1.5);
        opacity: 0;
    }
}

@media (max-width: 480px) {
    .music-player {
        top: 15px;
        left: 12px;
        right: auto;
        right: 12px;
        padding: 7px 10px;
        gap: 8px;
    }

    .music-button {
        width: 38px;
        height: 38px;
    }

    .music-name {
        font-size: 11px;
    }

    .volume-control input {
        width: 45px;
    }
}
</style>