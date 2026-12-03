<script setup lang="ts">
import Envelope from './Envelope.vue'
import GreetingLetter from './GreetingLetter.vue'
import MusicToggle from './MusicToggle.vue'
import type { ChristmasGreeting, Snowflake } from '../types/christmas'

defineProps<{
    isLetterOpen: boolean
    snowflakes: Snowflake[]
    greeting: ChristmasGreeting
}>()

const emit = defineEmits<{
    open: []
    close: []
}>()
</script>

<template>
    <section class="christmas-scene">

        <!-- Snowfall -->
        <div class="snow-layer">
            <span 
                v-for="snow in snowflakes"
                :key="snow.id"
                class="snowflake"
                :style="{
                    left: snow.left,
                    animationDelay: snow.delay,
                    animationDuration: snow.duration,
                    width: snow.size,
                    height: snow.size
                }"
            ></span>
        </div>

        <!-- Night sky -->
        <div class="moon"></div>

        <div class="stars">
            <span v-for="n in 12" :key="n">✦</span>
        </div>

        <!-- Christmas title -->
        <header class="christmas-heading">
            <p>✦ A LITTLE CHRISTMAS SURPRISE</p>
            <h1>Merry Christmas</h1>
            <span>May your season be filled with magic</span>
        </header>

        <!-- Christmas tree -->
        <div class="scene-tree">
            <div class="tree-star">★</div>
            <div class="tree-top">🎄</div>
            <div class="tree-lights">✨</div>
        </div>

        <!-- Snowy village -->
        <div class="village">
            <div class="house house-left">
                <div class="roof"></div>
                <div class="window"></div>
                <div class="door"></div>
            </div>

            <div class="house house-right">
                <div class="roof"></div>
                <div class="window"></div>
                <div class="door"></div>
            </div>

            <div class="snow-ground"></div>
        </div>

        <!-- Background Music -->
        <MusicToggle />

        <!-- Envelope -->
        <div class="envelope container">
            <p class="envelope-hint" v-if="!isLetterOpen">
                A special message is waiting for you
            </p>

            <Envelope
                :is-open="isLetterOpen"
                @open="emit('open')"
            />
        </div>

        <!-- Greeting -->
        <Transition name="letter">
            <GreetingLetter
                v-if="isLetterOpen"
                :greeting="greeting"
                @close="emit('close')"
            />
        </Transition>

    </section>
</template>

<style scoped>
.christmas-scene {
    min-height: 100vh;
    min-height: 100svh;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    background: 
        linear-gradient(180deg, #07172b 0%, #123451 55%, #31536a 100%);
    color: white;
}

.moon {
    position: absolute;
    top: 9%;
    right: 15%;
    width: 85px;
    height: 85px;
    border-radius: 50%;
    background: #fff4ce;
    box-shadow: 0 0 50px #fff4ce80;
}

.stars {
    position: absolute;
    inset: 0;
    pointer-events: none;
}

.stars span {
    position: absolute;
    color: #ffe9a6;
    animation: twinkle 2s infinite alternate;
}

.stars span:nth-child(1) {
    top: 15%;
    left: 15%;
}

.stars span:nth-child(2) {
    top: 20%;
    left: 45%;
}

.stars span:nth-child(3) {
    top: 30%;
    left: 80%;
}

.stars span:nth-child(4) {
    top: 10%;
    left: 65%;
}

.stars span:nth-child(5) {
    top: 35%;
    left: 25%;
}

.stars span:nth-child(6) {
    top: 24%;
    left: 90%;
}

.stars span:nth-child(7) {
    top: 40%;
    left: 10%;
}

.stars span:nth-child(8) {
    top: 12%;
    left: 30%;
}

.stars span:nth-child(9) {
    top: 28%;
    left: 58%;
}

.stars span:nth-child(10) {
    top: 45%;
    left: 75%;
}

.stars span:nth-child(11) {
    top: 18%;
    left: 5%;
}

.stars span:nth-child(12) {
    top: 37%;
    left: 48%;
}

.christmas-heading {
    z-index: 2;
    text-align: center;
    padding-top: 65px;
}

.christmas-heading p {
    color: #eacb91;
    letter-spacing: 4px;
    font-size: 11px;
}

.christmas-heading h1 {
    font-family: Georgia, serif;
    font-size: clamp(36px, 7vw, 65px);
    color: #fff1ce;
    text-shadow: 0 0 25px #f9dca1;
    margin: 15px 0;
}

.christmas-heading span {
    color: #d5e4ee;
    font-size: 14px;
}

.scene-tree {
    position: absolute;
    top: 36%;
    left: 50%;
    transform: translateX(-50px);
    text-align: center;
    z-index: 1;
}

.tree-star {
    color: #ffdb73;
    font-size: 22px;
    animation: twinkle 1.5s infinite alternate;
}

.tree-top {
    font-size: 65px;
}

.tree-lights {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
}

.village {
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 30%;
    background: linear-gradient(#243e53, #132638);
}

.snow-ground {
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 30px;
    background: #edf5f7;
    border-radius: 50% 50% 0 0;
}

.house {
    position: absolute;
    bottom: 15px;
    width: 110px;
    height: 100px;
    background: #405a6d;
    border: 2px solid #7892a3;
}

.house-left {
    left: 8%;
}

.house-right {
    right: 8%;
    transform: scale(1.25);
}

.roof {
    position: absolute;
    width: 85px;
    height: 85px;
    top: -43px;
    left: 10px;
    background: #263849;
    transform: rotate(45deg);
    border-top: 5px solid #e8f0f3;
}

.window {
    position: absolute;
    top: 25px;
    left: 35px;
    width: 35px;
    height: 35px;
    background: #ffd98a;
    box-shadow: 0 0 18px #ffd98a;
    border: 4px solid #5c7281;
}

.door {
    position: absolute;
    bottom: 0;
    right: 8px;
    width: 25px;
    height: 45px;
    background: #172c3b;
}

.envelope-container {
    position: absolute;
    top: 55%;
    left: 50%;
    transform: translate(-50px, -50px);
    z-index: 4;
    width: min(80%, 440px);
    text-align: center;
}

.envelope-hint {
    color: #e9e4d6;
    font-size: 13px;
    letter-spacing: 1px;
    margin-bottom: 22px;
    animation: twinkle 2s infinite alternate;
}

.scene-footer {
    position: absolute;
    bottom: 22px;
    z-index: 3;
    font-size: 12px;
    color: #d2e0e8;
}

.scene-footer span {
    color: #f16c78;
}

.snow-layer {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 5;
}

.snowflake {
    position: absolute;
    top: -10px;
    border-radius: 50%;
    background: white;
    opacity: 0.8;
    animation: snowfall linear infinite;
}

@keyframes snowfall {
    to {
        transform: translate3d(35px, 110vh, 0);
    }
}

@keyframes twinkle {
    from {
        opacity: 0.4;
    }

    to {
        opacity: 1;
    }
}

.letter-enter-active,
.letter-leave-active {
    transition: opacity 0.4s ease, transform 0.4s ease;
}

.letter-enter-from,
.letter-leave-to {
    opacity: 0;
    transform: scale(0.9);
}

@media (max-width: 600px) {
    .christmas-heading {
        padding-top: 85px;
    }

    .christmas-heading h1 {
        font-size: 39px;
    }

    .moon {
        width: 60px;
        height: 60px;
    }

    .scene-tree {
        top: 35%;
    }

    .house {
        transform: scale(0.8);
        transform-origin: bottom left;
    }

    .house-right {
        transform: scale(0.95);
        transform-origin: bottom right;
    }
}
</style>