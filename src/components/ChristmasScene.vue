<script setup lang="ts">
import Envelope from './Envelope.vue'
import GreetingLetter from './GreetingLetter.vue'
import MusicToggle from './MusicToggle.vue'
import ChristmasTree from './ChristmasTree.vue'
import ChristmasHouse from './ChristmasHouse.vue'
import type { ChristmasGreeting, Snowflake } from '../types/christmas.ts'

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
            <ChristmasTree />
        </div>

        <!-- Snowy village -->
        <div class="village">

            <div class="village-house village-house-left">
                <ChristmasHouse side="left" />
            </div>

            <div class="village-house village-house-right">
                <ChristmasHouse side="right" />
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
    bottom: 3%;
    left: 50%;
    transform: translateX(-50%);
    width: clamp(130px, 17vw, 210px);
    z-index: 2;
    pointer-events: none;
}

.village {
    position: absolute;
    bottom: 0;
    left: 0;

    width: 100%;
    height: 35%;

    background: linear-gradient(180deg, #243e53, #132638);
    z-index: 1;
}

/* house positioning */
.village-house {
    position: absolute;

    bottom: 18px;

    z-index: 4;
}

.village-house-left {
    left: 5%;
}

.village-house-right {
    right: 5%;
}

/* Snow Ground */
.snow-ground {
    position: absolute;

    bottom: 0;
    left: 0;

    width: 100%;
    height: 30px;

    background: #edf5f7;

    border-radius: 50% 50% 0 0;

    z-index: 3;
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
        width: 125px;
        bottom: 4%;
    }

    .village {
        height: 30%;
    }

    .village-house-left {
        left: -20px;
    }

    .village-house-right {
        right: -20px;
    }
}
</style>