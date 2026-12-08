export type Phase = 'idle' | 'falling' | 'approaching' | 'eating'
export type TamaState = {
    phase: Phase
    x: number
    target: number
    fullness: number
    energy: number
    asleep: boolean
    sleepQueued: boolean
    stats: boolean
}
export const initialState: TamaState = {
    phase: 'idle', x: 38, target: 70, fullness: 40, energy: 55,
    asleep: false, sleepQueued: false, stats: false,
}
export type Action = { type: 'feed' | 'advance' | 'stats' | 'sleep' | 'rest' }

export function tamaReducer(state: TamaState, action: Action): TamaState {
    switch (action.type) {
        case 'feed':
            if (state.asleep || state.phase !== 'idle') return state
            return { ...state, phase: 'falling', target: state.x < 50 ? 70 : 25 }
        case 'advance':
            if (state.phase === 'falling') return { ...state, phase: 'approaching' }
            if (state.phase === 'approaching') return {
                ...state, phase: 'eating',
                x: state.target + (state.target > state.x ? -13 : 13),
                fullness: Math.min(100, state.fullness + 20),
            }
            if (state.phase === 'eating') return {
                ...state, phase: 'idle', asleep: state.sleepQueued, sleepQueued: false,
            }
            return state
        case 'stats': return { ...state, stats: !state.stats }
        case 'sleep':
            if (state.phase !== 'idle') return { ...state, sleepQueued: !state.sleepQueued }
            return { ...state, asleep: !state.asleep }
        case 'rest': return state.asleep ? { ...state, energy: Math.min(100, state.energy + 2) } : state
    }
}
