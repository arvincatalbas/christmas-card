<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const progress = ref(0)
let timer: ReturnType<typeof setInterval>

onMounted(() => {
    timer = setInterval(() => {
        progress.value = Math.min(progress.values + 2, 100)

        if (progress.value >= 100) {
            clearInterval(timer)
        }
    }, 55)
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
    <section class="loading-screen">
        <div class="loading-stars">✦</div>

        <div class="loading-content">
            <div class="loading-tree">🎄</div>

            <h1>Christmas Magic</h1>

            <p>Preparing your Christmas surprise...</p>

            <div class="progress-track">
                <div 
                    class="progress-fill"
                    :style="{ width: `${progress}%`}"
                ></div>
            </div>

            <span class="progress-text">
                {{ progress }}% LOADING
            </span>
        </div>

        <div class="loading-decoration">❄ ✦ ❄</div>
    </section>
</template>

<style scoped>
.loading-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background: 
        radial-gradient(circle at 50% 35%, #1d4564, transparent 35%),
        linear-gradient(160deg, #07182a, #102c45, #061323);
    color: white;
}

.loading-content {
    text-align: center;
    z-index: 2;
}

.loading-tree {
    font-size: 75px;
    animation: treeGlow 2s infinite alternate;
}

.loading-content h1 {
    font-family: Georgia, serif;
    font-size: clamp(28px, 5vw, 48px);
    color: #f9e8bb;
    margin: 20px 0 10px;
}

.loading-content p {
    color: #c6d9e7;
    letter-spacing: 1px;
}

.progress-track {
    width: 240px;
    height: 6px;
    background: #ffffff25;
    border-radius: 20px;
    margin: 30px auto 12px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #b6d9e8, #f9e8bb);
    border-radius: inherit;
    transition: width 0.1s linear;
}

.progress-text {
    font-size: 12px;
    letter-spacing: 3px;
    color: #e8d9b6;
}

.loading-stars {
    position: absolute;
    top: 15%;
    font-size: 50%;
    color: #ffe8a5;
    animation: sparkle 2s infinite alternate;
}

.loading-decoration {
    position: absolute;
    bottom: 12px;
    color: white;
    letter-spacing: 25px;
    animation: sparkle 2s infinite alternate;
}

@keyframes treeGlow {
    from {
        filter: drop-shadow(0 0 5px #f4c96a);
    }
    to {
        filter: drop-shadow(0 0 25px #f4c96a);
    }
}

@keyframes sparkle {
    from {
        opacity: 0.3;
        transform: scale(0.9);
    }
    to {
        opacity: 1;
        transform: scale(1.1);
    }
}
</style>