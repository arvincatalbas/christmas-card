<script setup lang="ts">
import type { ChristmasGreeting } from '../types/christmas'

defineProps<{
    greeting: ChristmasGreeting
}>()

const emit = defineEmits<{
    close: []
}>()
</script>

<template>
    <div class="letter-overlay">
        <article class="greeting-card">

            <div class="card-decoration">❄ ✦ 🎄 ✦ ❄</div>

            <h2>Dear {{ greeting.recipient }},</h2>

            <p class="greeting-message">
                May your Christmas be filled with
                happiness, beautiful memories,
                endless blessings, and love.
            </p>

            <p class="greeting-message">
                May every little wish in your heart
                come true and may the coming year
                bring you countless reasons to smile.
            </p>

            <h3>Merry Christmas and Happy New Year!</h3>

            <div class="card-illustration">
                🎅🏻 ❤️ 🎄
            </div>

            <p class="signature">
                <strong>404Orangemask</strong>
            </p>

            <div class="card-actions">

                <button class="link">
                    Click the Link Below
                </button>

                <button class="close-button" @click="emit('close')">
                    Close Letter ✕
                </button>

            </div>

        </article>
    </div>
</template>

<style scoped>
.letter-overlay {
    position: fixed;
    inset: 0;
    z-index: 10;
    display: grid;
    place-items: center;
    padding: 20px;
    background: #061322b8;
    backdrop-filter: blur(8px);
}

.greeting-card {
    width: min(100%, 480px);
    max-height: 85vh;
    overflow-y: auto;
    padding: 40px 35px;
    text-align: center;
    color: #244333;
    background:
        radial-gradient(circle at 10% 10%, #f9dce0 0, transparent 20%),
        radial-gradient(circle at 90% 90%, #dcebdc 0, transparent 25%),
        #fffaf0;
    border: 2px solid #e5d5b5;
    border-radius: 18px;
    box-shadow: 0 20px 70px #0008;
    animation: paperAppear 0.7s ease;
}

.card-decoration {
    color: #a12b37;
    font-size: 25px;
    margin-bottom: 30px;
}

.greeting-card h2 {
    color: #9d2633;
    font-family: cursive;
    font-size: 29px;
    margin-bottom: 25px;
}

.greeting-message {
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 16px;
    line-height: 1.9;
    margin: 18px 0;
}

.greeting-card h3 {
    margin-top: 25px;
    color: #a12b37;
    font-family: Georgia, serif;
    font-size: 32px;
}

.card-illustration {
    font-size: 42px;
    margin: 15px 0;
}

.signature {
    line-height: 1.8;
    margin: 20px 0 25px;
    font-family: cursive;
}

/* Button container */
.card-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
    margin-top: 25px;
}

.link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    text-decoration: none;
    border: 2px solid #1fd28c;
    padding: 13px 24px;
    border-radius: 30px;

    background: #982936;
    color: white;

    font-size: 13px;
    font-weight: 700;
    cursor: pointer;

    transition: all 0.3s ease;
}

.link:hover {
    background: #641722;
    transform: translateY(-4px);
    box-shadow: 0 8px 18px #98293640;
}

.link .arrow {
    font-size: 17px;
    transition: transform 0.3s ease;
}

.link:hover .arrow {
    transform: translate(3px, -3px);
}

.close-button {
    border: 2px solid #f1d28c;
    padding: 13px 24px;
    border-radius: 30px;

    background: #982936;
    color: white;

    font-size: 13px;
    font-weight: 600;
    cursor: pointer;

    transition: 0.3s ease;
}

.close-button:hover {
    background: #641722;
    transform: translateY(-4px);
    box-shadow: 0 8px 18px #98293640;
}

@keyframes paperAppear {
    from {
        opacity: 0;
        transform: translateY(30px) scale(0.9);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

/* MOBILE RESPONSIVE */
@media (max-width: 480px) {
    .card-actions {
        flex-direction: column;
        gap: 12px;
    }

    .link,
    .close-button {
        width: 100%;
    }
}

@media (max-width: 480px) {
    .greeting-card {
        padding: 30px 22px;
    }

    .greeting-card h2 {
        font-size: 25px;
    }

    .greeting-message {
        font-size: 14px;
    }

    .greeting-card h3 {
        font-size: 28px;
    }
}
</style>