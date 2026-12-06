import { committed, currentLanguage, ffmpeg, fileName, handleEvent, partial, runtime, source, status } from './store'
import type { Word } from './store'

// Browser-only demo session. In the real Tauri build `isDesktop` is true and
// this module is never called, so it cannot affect the shipped app.
let timers: ReturnType<typeof setTimeout>[] = []
function clearTimers() { for (const id of timers) clearTimeout(id); timers = [] }
function later(ms: number, fn: () => void) { timers.push(setTimeout(fn, ms)) }

type Line = { lang: string; text: string }
const SCRIPT: Line[] = [
  { lang: 'fa', text: 'سلام به همه جلسه امروز را شروع می کنیم' },
  { lang: 'fa', text: 'اول درباره برنامه هفته آینده صحبت می کنیم' },
  { lang: 'en', text: 'Hello everyone welcome to the demo session' },
  { lang: 'fa', text: 'گزارش فروش ماه گذشته آماده شده است' },
  { lang: 'en', text: 'The transcript appears here in real time' },
  { lang: 'fa', text: 'می توانید خروجی متن را هم امتحان کنید' },
]

let clock = 0
function toWords(text: string): Word[] {
  return text.split(' ').map(word => { const start = clock; clock += 0.42; return { text: word, start, end: clock, join: false } })
}

export function startDemoSession() {
  clearTimers()
  clock = 0
  runtime.value = { os: 'Web demo', architecture: 'browser', logicalCores: 8, engineReady: true }
  ffmpeg.value = { available: true, version: 'demo' }
  status.value = { state: 'idle' }
}

function resetTranscript(kind: 'live' | 'system' | 'file', name: string) {
  clearTimers()
  clock = 0
  committed.value = []
  partial.value = []
  source.value = kind
  fileName.value = name
  currentLanguage.value = ''
}

export function demoAction(command: 'start_recording' | 'start_system' | 'stop_recording' | 'transcribe_file') {
  if (command === 'stop_recording') {
    clearTimers()
    if (partial.value.length) handleEvent({ type: 'commit', words: partial.value })
    status.value = { state: 'idle', code: 'done' }
    return
  }
  if (command === 'transcribe_file') {
    resetTranscript('file', 'demo-meeting.mp3')
    status.value = { state: 'processing', code: 'transcribing_file' }
    later(900, () => {
      for (const line of SCRIPT.slice(0, 4)) {
        currentLanguage.value = line.lang
        handleEvent({ type: 'commit', words: toWords(line.text) })
      }
      status.value = { state: 'idle', code: 'done' }
    })
    return
  }
  resetTranscript(command === 'start_system' ? 'system' : 'live', '')
  status.value = { state: 'recording', code: 'recording' }
  currentLanguage.value = 'fa'
  let index = 0
  const step = () => {
    const line = SCRIPT[index % SCRIPT.length]
    index++
    currentLanguage.value = line.lang
    const words = toWords(line.text)
    handleEvent({ type: 'partial', open: words, tail: [] })
    later(1400, () => {
      handleEvent({ type: 'commit', words })
      later(700, step)
    })
  }
  step()
}
