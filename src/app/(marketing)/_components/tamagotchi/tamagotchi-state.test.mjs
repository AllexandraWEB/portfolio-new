import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initialState, tamaReducer as reduce } from './tamagotchi-state.ts'

const act = (state, type) => reduce(state, { type })
const bite = state => act(act(state, 'advance'), 'advance')

test('rapid feeds cannot overlap or award fullness more than once per bite', () => {
    const falling = act(initialState, 'feed')
    assert.equal(act(falling, 'feed'), falling)
    const eating = bite(falling)
    assert.equal(eating.phase, 'eating')
    assert.equal(eating.fullness, 60)
    assert.equal(act(eating, 'feed'), eating)
    const idle = act(eating, 'advance')
    assert.equal(act(idle, 'advance').fullness, 60)
    assert.equal(idle.x, 57)
    const next = act(idle, 'feed')
    assert.equal(next.target, 25)
    assert.equal(bite(next).x, 38)
})

test('stats preserves feeding, location, and queued sleep until after the bite', () => {
    const falling = act(initialState, 'feed')
    const stats = act(falling, 'stats')
    assert.deepEqual({ ...stats, stats: false }, falling)
    const queued = act(stats, 'sleep')
    const eating = bite(queued)
    assert.equal(eating.asleep, false)
    const sleeping = act(eating, 'advance')
    assert.equal(sleeping.asleep, true)
    assert.equal(sleeping.stats, true)
    assert.equal(sleeping.fullness, 60)
    assert.equal(act(sleeping, 'feed'), sleeping)
    const habitat = act(sleeping, 'stats')
    assert.equal(habitat.asleep, true)
    const awake = act(habitat, 'sleep')
    assert.equal(awake.asleep, false)
    assert.equal(awake.x, sleeping.x)
})

test('sleep may be cancelled during feeding; energy and fullness cap at 100', () => {
    const queued = act(act(initialState, 'feed'), 'sleep')
    const cancelled = act(queued, 'sleep')
    assert.equal(act(bite(cancelled), 'advance').asleep, false)
    assert.equal(act({ ...initialState, asleep: true, energy: 99 }, 'rest').energy, 100)
    assert.equal(act({ ...initialState, asleep: true, energy: 100 }, 'rest').energy, 100)
    assert.equal(act(initialState, 'rest'), initialState)
    assert.equal(bite(act({ ...initialState, fullness: 95 }, 'feed')).fullness, 100)
})
