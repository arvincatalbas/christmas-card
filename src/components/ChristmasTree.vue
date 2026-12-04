<script setup lang="ts">
const ornaments = [
    { x: 110, y: 83, color: '#E74C3C', delay: '0s' },
    { x: 82, y: 119, color: '#FFD166', delay: '0.4s' },
    { x: 137, y: 125, color: '#E74C3C', delay: '0.8s' },
    { x: 62, y: 163, color: '#FFD166', delay: '0.2s' },
    { x: 110, y: 154, color: '#E74C3C', delay: '0.6s' },
    { x: 158, y: 165, color: '#FFD166', delay: '1s' },
    { x: 85, y: 198, color: '#E74C3C', delay: '0.3s' },
    { x: 137, y: 207, color: '#FFD166', delay: '0.7s' },
    { x: 110, y: 228, color: '#E74C3C', delay: '1.1s' },
]
</script>

<template>
    <div class="christmas-tree" aria-hidden="true">

        <svg
            viewBox="0 0 220 290"
            class="tree-svg"
            xmlns="http://www.w3.org/2000/svg"
        >

            <!-- Tree shadow -->
            <ellipse 
                cx="110"
                cy="276"
                rx="75"
                ry="9"
                fill="#07172B"
                opacity="0.5"
            />

            <!-- Tree trunk -->
            <rect
                x="94"
                y="235"
                width="32"
                height="40"
                rx="4"
                fill="#80502D"
            />

            <!-- Tree Branches -->
            <path 
                d="M110 35 L77 96 H91 L49 151 H72 L25 220 H195 L148 151 H171 L129 96 H143 Z"
                fill="#126044"
                stroke="#0A4836"
                stroke-width="3"
                stroke-linejoin="round"
            />

            <!-- Branch Highlights -->
            <path 
                d="M110 48 L83 95 H99 L60 149 H83 L40 210"
                fill="none"
                stroke="#24845A"
                stroke-width="5"
                stroke-linecap="round"
                opacity="0.8"
            />

            <path 
                d="M110 48 L137 95 H121 L160 149 H137 L180 210"
                fill="none"
                stroke="#24845A"
                stroke-width="5"
                stroke-linecap="round"
                opacity="0.8"
            />

            <!-- Snow on branches -->
            <path 
                d="M110 35 Q100 51 90 L101 58 L84 80 L98 75 L78 98
                   M76 96 Q62 111 53 127 L72 120 L48 150
                   M51 151 Q36 172 29 194 L54 179 L25 220
                   M110 35 Q120 51 130 61 L119 58 L136 80 L122 75 L142 98
                   M144 96 Q158 111 167 127 L148 120 L172 150
                   M169 151 Q184 172 191 194 L166 179 L195 220"
                fill="none"
                stroke="#E8F5FA"
                stroke-width="5"
                stroke-linecap="round"
                stroke-linejoin="round"
            />

            <!-- Garland -->
            <path 
                d="M94 87 Q145 106 77 132
                   M77 132 Q145 155 65 180
                   M65 180 Q145 202 50 222"
                fill="none"
                stroke="#E9C46A"
                stroke-width="3"
                stroke-linecap="round"
            />

            <!-- Christmas ornaments -->
            <g
                v-for="(item, index) in ornaments"
                :key="index"
            >
                <circle
                    :cx="item.x"
                    :cy="item.y"
                    r="6"
                    :fill="item.color"
                    stroke="#FFF0C2"
                    stroke-width="1.5"
                    class="ornaments"
                    :style="{ animationDelay: item.delay }"
                />

                <circle 
                    :cx="item.x - 2"
                    :cy="item.y - 2"
                    r="1.5"
                    fill="white"
                    opacity="0.8"
                />
            </g>

            <!-- Christmas lights -->
            <g class="tree-lights">
                <circle cx="94" cy="105" r="4" fill="#FFD166" />
                <circle cx="130" cy="110" r="4" fill="#FF6B6B" />
                <circle cx="76" cy="145" r="4" fill="#5EEAD4" />
                <circle cx="145" cy="150" r="4" fill="#FFD166" />
                <circle cx="110" cy="175" r="4" fill="#FF6B6B" />
                <circle cx="55" cy="195" r="4" fill="#FFD166" />
                <circle cx="165" cy="195" r="4" fill="#5EEAD4" />
                <circle cx="93" cy="215" r="4" fill="#FFD166" />
                <circle cx="132" cy="266" r="4" fill="#FF6B6B" />
            </g>

            <!-- Golden star -->
            <path 
                class="tree-top-star"
                d="M110 3 L116 19 L133 20 L120 31
                   L124 48 L110 38 L96 48 L100 31
                   L87 20 L104 19 Z"
                fill="#FFD166"
                stroke="#FFF0C2"
            />

            <!-- Star glow -->
            <circle 
                cx="110"
                cy="25"
                r="23"
                fill="#FFD166"
                opacity="0.12"
                class="star-glow"
            />

        </svg>

        <!-- Floating sparkles -->
        <span class="sparkle sparkle-one">✦</span>
        <span class="sparkle sparkle-two">✧</span>
        <span class="sparkle sparkle-three">✦</span>

    </div>
</template>

<style scoped>
.christmas-tree {
    position: relative;
    width: 100%;
    max-width: 220px;
    filter: drop-shadow(0 0 15px rgba(255, 209, 102, 0.2));
    animation: treeSway 5s ease-in-out infinite;
}

.tree.svg {
    display: block;
    width: 100%;
    height: auto;
    overflow: visible;
}

/* Golden star */
.tree-top-star {
    transform-origin: 110px 25px;
    animation: starTwinkle 2s ease-in-out infinite;
    filter: drop-shadow(0 0 8px #FFD166);
}

.star-glow {
    animation: starGlow 2s ease-in-out infinite alternate;
}

/* Tree ornaments */
.ornaments {
    transform-box: fill-box;
    transform-origin: center;
    animation: ornamentGlow 2s ease-in-out infinite alternate;
}

/* Christmas lights */
.tree-lights circle {
    animation: lightBlink 1.5s ease-in-out infinite alternate;
}

.tree-lights circle:nth-child(odd) {
    animation-delay: 0.5s;
}

/* Floating sparkles */
.sparkle {
    position: absolute;
    color: #FFD166;
    font-size: 17px;
    pointer-events: none;
    animation: sparkleFloat 3s ease-in-out infinite;
}

.sparkle-one {
    top: 25%;
    left: -5%;
}

.sparkle-two {
    top: 50%;
    right: -5%;
    animation-delay: 1s;
}

.sparkle-three {
    top: 75%;
    left: 0;
    animation-delay: 1.8s;
}

/* Animations */
@keyframes treeSway {
    0%, 100% {
        transform: rotate(-1deg);
    }

    50% {
        transform: rotate(1deg);
    }
}

@keyframes starTwinkle {
    0%, 100% {
        transform: scale(1);
        opacity: 1;
    }

    50% {
        transform: scale(1.15);
        opacity: 0.75;
    }
}

@keyframes starGlow {
    from {
        opacity: 0.1;
    }

    to {
        opacity: 0.35;
    }
}

@keyframes ornamentGlow {
    from {
        filter: brightness(0.85);
    }

    to {
        filter: brightness(1.4);
    }
}

@keyframes lightBlink {
    from {
        opacity: 0.4;
    }

    to {
        opacity: 1;
        filter: drop-shadow(0 0 5px white);
    }
}

@keyframes sparkleFloat {
    0%, 100% {
        transform: translateY(0) scale(0.8);
        opacity: 0.4;
    }

    50% {
        transform: translateY(-12px) scale(1.2);
        opacity: 1;
    }
}

@media (prefers-reduced-motion: reduce) {
    .christmas-tree,
    .tree-top-star,
    .star-glow,
    .ornaments,
    .tree-lights circle,
    .sparkle {
        animation: none;
    }
}
</style>