<script setup lang="ts">
defineProps < {
    isOpen: boolean
} > ()

const emit = defineEmits<{
    open: []
}>()
</script>

<template>
    <button
        class="envelope" 
        :class="{ opened: isOpen }" 
        :disable="isOpen" 
        @click="emit('open')"
        aria-label="Open your christmas greeting"
    >
        <div class="envelope-back"></div>

        <div class="letter-preview">
            <span>♥</span>
            <p>A Christmas Wish</p>
        </div>

        <div class="envelope-body"></div>

        <div class="envelope-flap"></div>

        <div class="envelope-seal">
            ✦
        </div>
    </button>
</template>

<style scoped>
.envelope {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 1.65;
    border: none;
    background: transparent;
    cursor: pointer;
    perspective: 1000px;
    filter: drop-shadow(0 15px 25px #0008);
    transition: transform 0.4s ease;
}

.envelope:hover:not(:disabled) {
    transform: translateY(-8px);
}

.envelope-back {
    position: absolute;
    inset: 0;
    background: #7b111d;
    border-radius: 12px;
}

.envelope-body {
    position: absolute;
    inset: 0;
    z-index: 2;
    background:
        linear-gradient(145deg, transparent 49%, #a72b37 50%) left,
        linear-gradient(215deg, transparent 49%, #8e1828 50%) right;
    background-size: 50% 100%;
    background-repeat: no-repeat;
    border-radius: 12px;
}

.envelope-flap {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 4;
    width: 100%;
    height: 55%;
    background: #bd3541;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
    transform-origin: top;
    transition: transform 0.7s ease, z-index 0s 0.35s;
}

.envelope-seal {
    position: absolute;
    z-index: 5;
    left: 50%;
    top: 43%;
    transform: translate(-50%, -50%);
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #e6c58c;
    color: #92232c;
    display: grid;
    place-items: center;
    font-size: 22px;
    transition: opacity 0.3s ease;
}

.letter-preview {
    position: absolute;
    z-index: 1;
    width: 80%;
    height: 85%;
    left: 10%;
    bottom: 5%;
    background: #fff8e9;
    color: #8d2430;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-radius: 5px;
    transition: transform 0.8s ease;
}

.letter-preview span {
    font-size: 28px;
}

.letter-preview p {
    font-family: Georgia, serif;
}

.envelope.opened .envelope-flap {
    transform: rotateX(180deg);
    z-index: 0;
}

.envelope.opened .letter-preview {
    transform: translateY(-85%);
}

.envelope.opened .envelope-seal {
    opacity: 0;
}

@media (prefers-reduced-motion: reduce) {

    .envelope,
    .envelope-flap,
    .letter-preview {
        transition: none;
    }
}
</style>