export type ChristmasStage =
    | 'loading'
    | 'scene'
    | 'letter'

export interface ChristmasGreeting { 
    recipient: string
    title: string
    message: string[]
    closing: string
    signature: string
}

export interface Snowflake { 
    id: number
    left: string
    delay: string
    duration: string
    size: string
}

// Default Christmas greeting
export const defaultGreeting: ChristmasGreeting = {
  recipient: 'Someone Special',
  title: 'Merry Christmas!',
  message: [
    'In this magical season of the year, I just want to remind you how special you are.',

    'May your Christmas be filled with happiness, beautiful memories, endless blessings, and love.',

    'May every little wish in your heart come true and may the coming year bring you countless reasons to smile.'
  ],
  closing: 'With love,',
  signature: 'Arvin Catalbas'
}

// Christmas website settings
export interface ChristmasSettings {
  loadingDuration: number
  enableSnowfall: boolean
  enableMusic: boolean
  enableStars: boolean
  enableMoon: boolean
}

export const christmasSettings: ChristmasSettings = {
    loadingDuration: 3000,
    enableSnowfall: true,
    enableMusic: true,
    enableStars: true,
    enableMoon: true
}

// Generate animated snowfall
export function generateSnowflakes(
    count: number = 55
): Snowflake[] { 
    return Array.from({ length: count }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${5 + Math.random() * 7}s`,
        size: `${5 + Math.random() * 6}px`
    }))
}