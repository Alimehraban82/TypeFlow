import { isTauri } from '@tauri-apps/api/core'
import { getCurrentWindow } from '@tauri-apps/api/window'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AudioLines, FileAudio2, House, User } from 'lucide-react'
import { t, stateLabel } from './i18n'
import { ffmpeg, runtime, settings, start, status, stop, view, type View } from './store'
import { useStoreRevision } from './react-store'
import { version } from '../../../package.json'
import ToolsPanel from './components/ToolsPanel'

const Home = lazy(() => import('./views/HomeView'))
const Live = lazy(() => import('./views/LiveView'))
const Files = lazy(() => import('./views/FilesView'))
const Creator = lazy(() => import('./views/CreatorView'))

const items = [
  { id: 'home', icon: House, label: 'nav_home' },
  { id: 'live', icon: AudioLines, label: 'nav_live' },
  { id: 'files', icon: FileAudio2, label: 'nav_files' },
] as const
const screens = { home: Home, live: Live, files: Files, creator: Creator }

export default function App() {
  useStoreRevision()
  const [toolsOpen, setToolsOpen] = useState(true)
  const main = useRef<HTMLElement>(null)
  const selected: View = view.value
  const Screen = screens[selected]
  const title = t('appName')
  useEffect(() => {
    document.title = title
    if (isTauri()) void getCurrentWindow().setTitle(title).catch(() => {})
  }, [title])
  useEffect(() => { void start(); return stop }, [])
  useEffect(() => { main.current?.scrollTo(0, 0) }, [selected])
  return <div className="shell">
    <aside className="card sidebar">
      <div className="ws"><div className="av">{settings.locale === 'fa' ? 'ت' : 'T'}</div><b>{t('ws')}</b><span>▾</span></div>
      <nav>{items.map(item => <button key={item.id} type="button"
        className={selected === item.id ? 'nav-btn active' : 'nav-btn'}
        aria-current={selected === item.id ? 'page' : undefined}
        onClick={() => { view.value = item.id }}><item.icon size={18} strokeWidth={1.8} /><span>{t(item.label)}</span></button>)}
        <div className="nav-div" />
        <button type="button" className={selected === 'creator' ? 'nav-btn active' : 'nav-btn'}
          aria-current={selected === 'creator' ? 'page' : undefined}
          onClick={() => { view.value = 'creator' }}><User size={18} strokeWidth={1.8} /><span>{t('nav_creator')}</span></button>
      </nav>
      <div className="side-foot">
        <div className="plan"><b>◈ {t('home_engine')}</b><p>{t('home_engine_value')}</p>
          <p>{runtime.value ? `${runtime.value.architecture} · ${runtime.value.logicalCores}` : '…'} · {ffmpeg.value ? (ffmpeg.value.available ? 'FFmpeg ✓' : 'FFmpeg ···') : '…'} · <bdi dir="ltr">v{version}</bdi></p>
          <div className="row"><i /></div></div>
        <div className="side-toggles">
          <button type="button" className="mini" onClick={() => { settings.locale = settings.locale === 'fa' ? 'en' : 'fa' }}>{settings.locale === 'fa' ? 'EN' : 'فا'}</button>
          <button type="button" className="mini" onClick={() => { settings.theme = settings.theme === 'light' ? 'dark' : 'light' }}>◐</button>
        </div>
        <div className="status-pill"><span className={`dot${status.value.state === 'recording' ? ' rec' : ''}`} />
          <span>{stateLabel(status.value.state)}</span></div>
      </div>
    </aside>
    <main ref={main} className="card main"><Suspense fallback={null}><Screen /></Suspense></main>
    {toolsOpen && <ToolsPanel onClose={() => setToolsOpen(false)} />}
    {!toolsOpen && <button type="button" className="reopen show" onClick={() => setToolsOpen(true)}>🛠</button>}
  </div>
}
