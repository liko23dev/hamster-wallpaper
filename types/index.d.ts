/** sitting: nothing has run yet. running: a turn is running. stopping: a turn ended. */
export type Mood = 'sitting' | 'running' | 'stopping'

declare module 'claude-code' {
  interface PluginState {
    hamster: { mood: Mood }
  }
}
