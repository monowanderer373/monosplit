import { defineConfig } from 'vitest/config'

// Node 26 enables an experimental `localStorage` global by default. Without a
// `--localstorage-file` it is unusable, and because it already exists on
// `globalThis` the jsdom environment cannot install its own working storage.
// Every Zustand persist write then fails with "Cannot read properties of
// undefined (reading 'setItem')". Worker processes disable that global so the
// browser-like storage behaves exactly as it does on the Node 22 CI runtime.
const nodeMajor = Number.parseInt(process.versions.node.split('.')[0] ?? '0', 10)
const workerExecArgv = nodeMajor >= 26 ? ['--no-webstorage'] : []

export default defineConfig({
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    execArgv: workerExecArgv,
  },
})
