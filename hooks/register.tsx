import { atom, read, update } from 'claude-code'
import type { Register, ThemeSetArgs } from 'claude-code'

import type { Mood } from '../types'
import { makeColors } from './make-colors.js'
import { SCENES } from './scene'

const mood = atom({ plugin: 'hamster', key: 'mood' } as const, 'sitting' as Mood)

const { theme } = makeColors({
  label: 'Hamster',
  only: 'dark',
  roles: { accent: '#e0a050', danger: '#e5564f', success: '#6fb58a', warning: '#e0a93f', pro: '#a78bea' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#15131c',
        'surface-1': '#1b1924',
        'surface-2': '#221f2c',
        'surface-3': '#282534',
        'text-primary': '#f1f3f9',
        'text-secondary': '#ccd2e0',
        'text-muted': '#a3abbe',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'hamster', glass: { blur: 14, tint: '#15131c', opacity: 0.62 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    // A session that stopped mid-turn would otherwise come back still running.
    await update($, mood, () => 'sitting')
    const set = await $.theme.set(LOOK)

    // A cloud session starts before the app attaches, so this is no news to the person.
    if (!set.isDrawn) {
      $.ui.log(set.reason, { to: 'debug' })
    }

    return next(e)
  })

  // Subagents have turns of their own: only the main one counts.
  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      await update($, mood, () => 'running')
    }

    return next(e)
  })

  // Fires for an answer, an interruption and an error alike.
  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      await update($, mood, () => 'stopping')
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'hamster') {
      return next(e)
    }

    const now = await read($, mood)
    const { Svg } = $.ui.resolve(e)
    const alt = now === 'running' ? 'A hamster running in its wheel: Claude is working' : 'A hamster sitting in its wheel: Claude is idle'

    return <Svg source={SCENES[now]} alt={alt} isInteractive />
  })
}
