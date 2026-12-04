<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
    side?: 'left' | 'right'
}>(), {
    side: 'left'
})

const houseClass = computed(() => `house-${props.side}`)

const lights = [
    { color: 'red', delay: '0s' },
    { color: 'yellow', delay: '.3s' },
    { color: 'green', delay: '.6s' },
    { color: 'blue', delay: '.9s' },
    { color: 'red', delay: '1.2s' },
    { color: 'yellow', delay: '1.5s' },
    { color: 'green', delay: '1.8s' },
    { color: 'blue', delay: '2.1s' },
]
</script>

<template>
    <div class="christmas-house" :class="houseClass">

        <!-- Chimney -->
        <div class="chimney">
            <div class="chimney-snow"></div>
            <span class="smoke smoke-one"></span>
            <span class="smoke smoke-two"></span>
            <span class="smoke smoke-three"></span>
        </div>

        <!-- House Roof -->
        <div class="house-roof">
            <div class="roof-surface"></div>

            <!-- Snow on roof -->
            <div class="roof-snow"></div>
            <div class="roof-snow-edge"></div>

            <!-- Icicles -->
            <div class="icicles">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <!-- Christmas lights -->
            <div class="light-wire">
                <span v-for="(light, index) in lights" :key="index" class="christmas-bulb" :class="light.color"
                    :style="{ animationDelay: light.delay }"></span>
            </div>
        </div>

        <!-- House body -->
        <div class="house-body">

            <!-- Left window -->
            <div class="house-window window-left">
                <div class="window-cross"></div>
            </div>

            <!-- Right window -->
            <div class="house-window window-right">
                <div class="window-cross"></div>
            </div>

            <!-- Main door -->
            <div class="house-door">
                <span class="door-knob"></span>
                <span class="door-wreath">🎄</span>
            </div>

            <!-- Christmas wreath -->
            <div class="wall-wreath">
                <span>🎀</span>
            </div>

            <!-- Wall decoration -->
            <div class="wall-star">✦</div>

        </div>

        <!-- Snow accumulated at the bottom -->
        <div class="house-snow"></div>

    </div>
</template>

<style scoped>
.christmas-house {
    --house-scale: 1;

    position: relative;
    width: 155px;
    height: 145px;
    transform: scale(var(--house-scale));
    transform-origin: bottom center;
    pointer-events: none;
}

/* Left and right house positioning */
.house-left {
    margin-left: 0;
}

.house-right {
    margin-left: 0;
}

/* Chimney */
.chimney {
    position: absolute;

    width: 24px;
    height: 74px;

    top: -28px;
    right: 25px;

    z-index: 1;

    background: linear-gradient(
        90deg,
        #74332f,
        #98453e,
        #74332f);

    border: 2px solid #542b2b;

    box-shadow:
        inset 2px 0 4px #ffffff15,
        2px 0 5px #0005;
}

.chimney-snow {
    position: absolute;
    top: -6px;
    left: -5px;
    width: 32px;
    height: 10px;
    background: #f7fcff;
    border-radius: 50%;
    box-shadow: 0 2px 5px #ffffff80;
}

/* Animated chimney smoke */
.smoke {
    position: absolute;
    bottom: calc(100% - 3px);
    left: 4px;

    width: 9px;
    height: 9px;

    border-radius: 50%;
    background: #dce7ee;

    opacity: 0;
    z-index: 5;
    
    animation: chimneySmoke 3s infinite;
}

.smoke-two {
    animation-delay: 1s;
    left: 12px;
}

.smoke-three {
    animation-delay: 2s;
    left: 2px;
}

@keyframes chimneySmoke {
    0% {
        transform: translateY(0) scale(.5);
        opacity: 0;
    }

    25% {
        opacity: .5;
    }

    70% {
        opacity: .3;
    }

    100% {
        transform: translate(5px, -20px) scale(1.2);
        opacity: 0;
    }
}

/* Roof */
.house-roof {
    position: absolute;
    top: 0;
    left: -10px;
    width: 175px;
    height: 78px;
    z-index: 3;
}

.roof-surface {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: repeating-linear-gradient(
        160deg,
        transparent 0px,
        transparent 12px,
        rgba(255, 255, 255, 0.045) 13px,
        transparent 15px
    ),
    linear-gradient(
        135deg,
        #71899b 0%,
        #405b70 40%,
        #263e52 75%,
        #192f42 100%
    );
    clip-path: polygon(
        50% 0, 
        100% 100%, 
        0 100%
    );
    filter: 
        drop-shadow(0 5px 5px rgba(0, 0, 0, 0.5))
        drop-shadow(0 0 3px rgba(190, 220, 240, 0.3));
}

.roof-snow-edge {
    position: absolute;
    left: -10px;
    bottom: -3px;
    width: 195px;
    height: 10px;
    border-radius: 50%;
    background: #edf7ff;
    box-shadow: 0 3px 7px #bcd4e6;
    z-index: 4;
}

/* House body */
.house-body {
    position: absolute;
    left: 10px;
    top: 68px;
    
    width: 135px;
    height: 77px;

    z-index: 2;

    background: linear-gradient(
        120deg, 
        #526e80, 
        #344e61
    );

    border: 2px solid #819cac;

    box-shadow: inset 0 0 18px #182c3a80;
}

/* Glowing windows */
.house-window {
    position: absolute;
    top: 20px;
    width: 30px;
    height: 34px;
    background: #ffe29a;
    border: 5px solid #3c5668;
    box-shadow: 0 0 12px #ffd36c, 0 0 25px #ffd36c80;
    animation: windowGlow 3s infinite alternate;
}

.window-left {
    left: 12px;
}

.window-right {
    right: 12px;
}

.window-cross {
    position: absolute;
    inset: 0;
    background:
        linear-gradient(to right,
            transparent 43%,
            #805e43 43%,
            #805e43 56%,
            transparent 56%),
        linear-gradient(to bottom,
            transparent 43%,
            #805e43 43%,
            #805e43 56%,
            transparent 56%);
}

@keyframes windowGlow {
    from {
        filter: brightness(.85);
    }

    to {
        filter: brightness(1.2);
    }
}

/* Door */
.house-door {
    position: absolute;
    bottom: 0;
    left: 53px;
    width: 34px;
    height: 57px;
    background: linear-gradient(90deg, #462e31, #704044);
    border: 2px solid #2a343b;
    border-bottom: none;
}

.door-knob {
    position: absolute;
    right: 5px;
    top: 28px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #ffd36d;
}

.door-wreath {
    position: absolute;
    top: 6px;
    left: 6px;
    font-size: 17px;
}

/* Wall wreath */
.wall-wreath {
    position: absolute;
    right: 1px;
    top: 57px;
    font-size: 16px;
}

/* Wall star */
.wall-star {
    position: absolute;
    top: 5px;
    left: 62px;
    color: #ffdf88;
    text-shadow: 0 0 8px #ffdf88;
}

/* Snow at the base */
.house-snow {
    position: absolute;

    bottom: -2px;
    left: -5px;

    width: 165px;
    height: 12px;

    z-index: 6;

    border-radius: 50%;

    background: #f5fbff;

    box-shadow: 
        0 -3px 10px #ffffff60,
        0 2px 5px #c8e0ed;
}

/* Mobile */
@media (max-width: 600px) {
    .christmas-house {
        --house-scale: .72;
    }
}
</style>
