'use client'

import Image from 'next/image'
import { type CSSProperties, useEffect, useId, useReducer, useState, useSyncExternalStore } from 'react'
import { Button } from '@/src/components/ui/button'
import { initialState, tamaReducer } from './tamagotchi-state'

const motionQuery = '(prefers-reduced-motion: reduce)'
function subscribeMotion(callback: () => void) {
    const query = window.matchMedia(motionQuery)
    query.addEventListener('change', callback)
    return () => query.removeEventListener('change', callback)
}
const getReducedMotion = () => window.matchMedia(motionQuery).matches
const getServerMotion = () => true

function Stat({ label, value }: { label: string; value: number }) {
    return (
        <div>
            <div className="mb-0.5 flex justify-between gap-1"><span>{label}</span><span>{value}</span></div>
            <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} className="h-[0.7em] overflow-hidden border border-current bg-black/10">
                <div className="h-full bg-current" style={{ width: `${value}%` }} />
            </div>
        </div>
    )
}

export default function Tamagotchi() {
    const [state, dispatch] = useReducer(tamaReducer, initialState)
    const [frame, setFrame] = useState(0)
    const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, getServerMotion)
    const screenId = useId()
    const moving = state.phase === 'approaching'
    const facingLeft = state.target < state.x
    const x = moving ? state.target + (facingLeft ? 13 : -13) : state.x

    useEffect(() => {
        if (state.phase === 'idle') return
        const duration = reducedMotion ? 0 : { falling: 650, approaching: 950, eating: 250 }[state.phase]
        const timer = window.setTimeout(() => dispatch({ type: 'advance' }), duration)
        return () => window.clearTimeout(timer)
    }, [state.phase, reducedMotion])

    useEffect(() => {
        if (reducedMotion || state.asleep) return
        const timer = window.setInterval(() => setFrame(value => (value + 1) % 4), 83)
        return () => window.clearInterval(timer)
    }, [reducedMotion, state.asleep])

    useEffect(() => {
        if (!state.asleep) return
        const timer = window.setInterval(() => dispatch({ type: 'rest' }), 1000)
        return () => window.clearInterval(timer)
    }, [state.asleep])

    const controlClass = 'absolute z-20 h-[6.8%] w-[10.2%] -translate-x-1/2 -translate-y-1/2 rounded-full border-0 bg-transparent p-0 hover:bg-white/20 focus-visible:border-0 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-100 active:translate-y-[-50%]'

    return (
        <div className="absolute -top-[58.04%] -left-[8.51%] aspect-1024/1535 w-[108.94%]" role="group" aria-label="Chomp Tamagotchi">
            <div id={screenId} data-testid="tama-screen" data-phase={state.phase} data-asleep={state.asleep} className="absolute top-[50.52%] left-[29.84%] h-[22.6%] w-[40.39%] overflow-hidden rounded-[8%] bg-[#b0d977] [container-type:inline-size]">
                <div className={`absolute inset-0 bg-[url('/assets/tamagotchi/background/tamagotchi-bg.webp')] bg-size-[100%_100%] bg-no-repeat [image-rendering:pixelated] ${state.asleep ? 'brightness-50' : ''}`} />
                {state.asleep && <div className="absolute inset-0 bg-blue-900/50 mix-blend-multiply" />}
                {(state.phase === 'falling' || moving) && [0, 1, 2].map(pellet => (
                    <span key={pellet} data-testid="pellet" className={`absolute top-(--pellet-ground) h-[3cqw] w-[3cqw] bg-[#734426] shadow-[1px_1px_0_#452b1a] ${reducedMotion ? '' : 'transition-[top] duration-500 ease-in starting:top-[-8%]'}`} style={{ left: `${state.target + pellet * 3 - 3}%`, '--pellet-ground': `${75 + pellet % 2 * 3}%` } as CSSProperties} />
                ))}
                <div data-testid="chomp" className={`absolute bottom-[18%] h-[32cqw] w-[32cqw] -translate-x-1/2 ${reducedMotion ? '' : 'transition-[left] duration-[950ms] ease-linear'}`} style={{ left: `${x}%` }}>
                    <div className={`h-full w-full origin-bottom ${state.phase === 'eating' && !reducedMotion ? 'translate-y-[8%] scale-y-85' : ''}`}>
                        <div className={`h-full w-full bg-[url('/assets/tamagotchi/tama/chomp/chomp_idle.png')] bg-size-[400%_300%] bg-no-repeat [image-rendering:pixelated] ${moving && facingLeft ? '-scale-x-100' : ''}`} style={{ backgroundPosition: `${(reducedMotion || state.asleep ? 0 : frame) * 100 / 3}% ${moving ? 50 : 0}%` }} />
                    </div>
                    {state.asleep && <span className="absolute -top-[8%] right-0 font-mono text-[11cqw] font-bold text-white" aria-hidden="true">Z</span>}
                </div>
                {state.stats && <div className={`absolute inset-0 z-10 flex flex-col justify-center gap-[8cqw] px-[9%] font-mono text-[9cqw] leading-tight font-bold ${state.asleep ? 'bg-[#172b48] text-[#c5e0ee]' : 'bg-[#d4eaa9] text-[#263b20]'}`}>
                    <Stat label="Fullness" value={state.fullness} />
                    <Stat label="Energy" value={state.energy} />
                </div>}
                <div className="pointer-events-none absolute inset-0 z-10 bg-[repeating-linear-gradient(0deg,#00000008_0_1px,transparent_1px_3px)]" />
            </div>
            <Image src="/assets/tamagotchi/body/tama-body.webp" alt="Chrome Tamagotchi shell" width={1024} height={1535} preload sizes="(max-width: 600px) 57vw, 26vw" className="pointer-events-none relative h-auto w-full" />
            <Button type="button" variant="ghost" aria-label="Feed Chomp" aria-disabled={state.asleep || state.phase !== 'idle'} onClick={() => dispatch({ type: 'feed' })} className={`${controlClass} top-[84%] left-[35.2%]`} />
            <Button type="button" variant="ghost" aria-label="Toggle stats" aria-pressed={state.stats} aria-controls={screenId} onClick={() => dispatch({ type: 'stats' })} className={`${controlClass} top-[85.8%] left-[49.3%]`} />
            <Button type="button" variant="ghost" aria-label={state.asleep ? 'Wake Chomp' : state.sleepQueued ? 'Cancel queued sleep' : 'Put Chomp to sleep'} aria-pressed={state.asleep || state.sleepQueued} onClick={() => dispatch({ type: 'sleep' })} className={`${controlClass} top-[84%] left-[63.7%]`} />
            <span className="sr-only" role="status">{state.asleep ? 'Chomp is sleeping.' : state.sleepQueued ? 'Chomp will sleep after eating.' : state.phase === 'eating' ? 'Chomp ate the food.' : state.phase === 'idle' ? 'Chomp is awake.' : 'Feeding Chomp.'}</span>
        </div>
    )
}
