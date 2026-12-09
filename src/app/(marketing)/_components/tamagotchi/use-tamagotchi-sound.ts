'use client'

import { useEffect, useRef } from 'react'

type Sound = 'feed' | 'stats' | 'sleep' | 'wake'

// Short square-wave melodies inspired by the original pocket-pet speaker.
const melodies: Record<Sound, number[]> = {
    feed: [1568, 2093, 2637],
    stats: [2093, 1568],
    sleep: [1568, 1175, 784],
    wake: [784, 1175, 2093],
}

export function useTamagotchiSound() {
    const audio = useRef<AudioContext | null>(null)
    const voices = useRef(new Set<OscillatorNode>())

    useEffect(() => {
        const activeVoices = voices.current

        return () => {
            for (const voice of activeVoices) voice.stop()
            activeVoices.clear()
            const context = audio.current
            audio.current = null
            if (context) void context.close().catch(() => {})
        }
    }, [])

    return async function playSound(sound: Sound) {
        try {
            // Create/resume only from a button activation, never on page load.
            if (!audio.current) audio.current = new AudioContext()
            const context = audio.current
            if (context.state === 'suspended') await context.resume()
            if (audio.current !== context || context.state !== 'running') return

            // Replace the previous beep instead of stacking loud overlapping tones.
            for (const voice of voices.current) voice.stop()
            voices.current.clear()

            melodies[sound].forEach((frequency, index) => {
                const oscillator = context.createOscillator()
                const volume = context.createGain()
                const start = context.currentTime + index * 0.085
                const end = start + 0.065

                oscillator.type = 'square'
                oscillator.frequency.value = frequency
                volume.gain.setValueAtTime(0, start)
                volume.gain.linearRampToValueAtTime(0.025, start + 0.004)
                volume.gain.setValueAtTime(0.025, end - 0.012)
                volume.gain.linearRampToValueAtTime(0, end)
                oscillator.connect(volume)
                volume.connect(context.destination)

                voices.current.add(oscillator)
                oscillator.onended = () => {
                    oscillator.disconnect()
                    volume.disconnect()
                    voices.current.delete(oscillator)
                }
                oscillator.start(start)
                oscillator.stop(end)
            })
        } catch {
            // Audio support or browser policy must never interrupt the game.
        }
    }
}
