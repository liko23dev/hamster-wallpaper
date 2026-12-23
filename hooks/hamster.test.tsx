import { expect, test } from 'claude-code/testing'

const BACKDROP = {
  plugin: 'hamster',
  component: 'Backdrop',
  requestId: 'backdrop',
  props: { scene: 'hamster', plugin: 'hamster', glass: false },
} as const

test('runs for a main turn only, and sits when it ends', async ($, on) => {
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: true, requestId: 'backdrop' } }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...BACKDROP, surface })
    const alt = async () => String((await ui.find({ type: 'Svg' }))?.props.alt)

    expect(await alt()).toMatch(/idle/)
    await $.turn.start({ text: '', turnId: 'a', agentId: 'helper' })
    expect(await alt()).toMatch(/idle/)
    await $.turn.start({ text: 'hi', turnId: 't' })
    expect(await alt()).toMatch(/working/)
    await $.turn.complete({ turnId: 'a', agentId: 'helper', reason: 'answer', text: '', durationMs: 1 } as never)
    expect(await alt()).toMatch(/working/)
    await $.turn.complete({ turnId: 't', reason: 'aborted', text: '', durationMs: 1 } as never)
    expect(await alt()).toMatch(/idle/)
    await ui.unmount()
  }
})

test('says nothing in the chat when no app is attached yet', async ($, on) => {
  const shown: unknown[] = []

  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', () => ({ value: { isDrawn: false, reason: 'no client yet' } }))
  on('ui.log', (_, e) => {
    shown.push(e.to)

    return { value: undefined }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  expect(shown).toEqual(['debug'])
})
