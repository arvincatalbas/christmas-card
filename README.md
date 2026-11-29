# 🎄 CHRISTMAS CARD

```text
   _____ _   _ ____  _____ _____ __  __    _    ____
  / ____| | | |  _ \|_   _/ ____|  \/  |  / \  |  _ \
 | |    | |_| | |_) | | || |    | |\/| | / _ \ | |_) |
 | |____|  _  |  _ <  | || |____| |  | |/ ___ \|  _ <
  \_____|_| |_|_| \_\ |_| \_____|_|  |_/_/   \_\_| \_\
```

<p align="center">
  <code>AN INTERACTIVE CHRISTMAS GREETING EXPERIENCE</code>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue.js-3-42b883?style=for-the-badge&logo=vuedotjs&logoColor=white">
  <img src="https://img.shields.io/badge/TypeScript-Enabled-3178C6?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-Powered-646CFF?style=for-the-badge&logo=vite&logoColor=white">
  <img src="https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge">
</p>

---

## 01. PROJECT DESCRIPTION

**Christmas Card** is an interactive Christmas greeting website developed using Vue 3 and TypeScript.

The project provides a magical Christmas experience through animated winter scenery, falling snow, sparkling stars, a glowing moon, Christmas trees, and snow-covered houses.

Visitors are welcomed with an animated loading screen before entering a beautiful Christmas village. At the center of the scene is an interactive envelope that visitors can click to reveal a personalized Christmas greeting.

The project aims to create a memorable and enjoyable way to share Christmas wishes with someone special.

## 02. FEATURES

```text
[01] CHRISTMAS LOADING SCREEN
     - Animated loading progress.
     - Glowing Christmas decorations.
     - Smooth transition to the main scene.

[02] INTERACTIVE CHRISTMAS BACKGROUND
     - Animated snowfall.
     - Beautiful night sky.
     - Glowing moon and sparkling stars.
     - Christmas tree decorations.
     - Snow-covered Christmas houses.

[03] INTERACTIVE ENVELOPE
     - Clickable Christmas envelope.
     - Animated envelope opening.
     - Letter reveal animation.

[04] CHRISTMAS GREETING
     - Personalized Christmas message.
     - Decorative greeting letter.
     - Christmas-themed typography.
     - Interactive close button.

[05] RESPONSIVE DESIGN
     - Desktop compatibility.
     - Tablet compatibility.
     - Mobile-friendly layout.
```

## 03. TECHNOLOGY STACK

| Technology | Purpose |
|:---|:---|
| Vue 3 | Frontend framework |
| TypeScript | Type-safe development |
| Vite | Development server and build tool |
| HTML5 | Application structure |
| CSS3 | Styling and animations |
| JavaScript | Interactive functionality |
| Lucide Vue Next | Icon library |
| Prettier | Code formatting |

## 04. PROJECT FOLDER STRUCTURE

```text
christmas-card/
│
├── public/
│   ├── images/
│   │   ├── christmas-background.png
│   │   ├── christmas-tree.png
│   │   ├── christmas-house.png
│   │   ├── moon.png
│   │   └── envelope.png
│   │
│   ├── sounds/
│   │   └── christmas-music.mp3
│   │
│   └── favicon.ico
│
├── src/
│   │
│   ├── assets/
│   │   ├── styles/
│   │   │   ├── main.css
│   │   │   ├── animations.css
│   │   │   └── responsive.css
│   │   │
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── LoadingScreen.vue
│   │   ├── Snowfall.vue
│   │   ├── ChristmasScene.vue
│   │   ├── ChristmasTree.vue
│   │   ├── ChristmasHouse.vue
│   │   ├── Envelope.vue
│   │   ├── GreetingLetter.vue
│   │   └── MusicToggle.vue
│   │
│   ├── composables/
│   │   ├── useChristmas.ts
│   │   └── useSnowfall.ts
│   │
│   ├── types/
│   │   └── christmas.ts
│   │
│   ├── App.vue
│   └── main.ts
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 05. INSTALLATION AND SETUP

**Prerequisites**

Make sure the following software is installed:

- Node.js
- npm
- Visual Studio Code
- Git

**Step 01. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**Step 02. Navigate to the project directory**

```bash
cd christmas-card
```

**Step 03. Install dependencies**

```bash
npm install
```

**Step 04. Install additional packages**

```bash
npm install lucide-vue-next
```

**Step 05. Install Prettier (optional)**

```bash
npm install -D prettier
```

**Step 06. Start the development server**

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173/
```

## 06. AVAILABLE COMMANDS

| Command | Description |
|:---|:---|
| `npm run dev` | Start development server |
| `npm run build` | Build production files |
| `npm run preview` | Preview production build |

## 07. DEVELOPMENT WORKFLOW

```text
       START APPLICATION
              |
              v
       LOADING SCREEN
              |
              v
       CHRISTMAS SCENE
              |
              v
       CLICK ENVELOPE
              |
              v
       OPEN ENVELOPE
              |
              v
       DISPLAY GREETING
              |
              v
       CLOSE LETTER
              |
              v
       RETURN TO SCENE
```

## 08. CUSTOMIZATION

You can customize the Christmas greeting by editing:

```text
src/components/GreetingLetter.vue
```

Personalize the following information:

```typescript
Recipient: "Dear Someone Special"

Greeting:
"May your Christmas be filled with happiness,
love, blessings, and unforgettable memories."

Signature: "Your Name"
```

You can also customize the Christmas environment, colors, decorations, animations, and background assets.

## 09. PROJECT GOAL

The goal of this project is to explore modern frontend development using Vue 3 and TypeScript while creating an interactive, creative, and responsive Christmas greeting experience.

It combines component-based architecture, CSS animations, TypeScript functionality, and interactive user experiences.

---

<p align="center">
  <code>MADE WITH ❤️ AND CHRISTMAS MAGIC</code>
</p>

<p align="center">
  <code>MERRY CHRISTMAS & HAPPY HOLIDAYS! 🎄</code>
</p>