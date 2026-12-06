import { useState } from 'react'
import { t } from '../i18n'
import { committed, fileName, language, settings, source } from '../store'
import { useStoreRevision } from '../react-store'
import ExportControl from './ExportControl'
import Segments from './Segments'

function Switch({ on, onFlip, label }: { on: boolean; onFlip: () => void; label: string }) {
  return <label className="sw" aria-label={label}><input type="checkbox" checked={on} onChange={onFlip} /><i /></label>
}

export default function ToolsPanel({ onClose }: { onClose: () => void }) {
  useStoreRevision()
  const [tab, setTab] = useState<'tools' | 'files'>('tools')
  const words = committed.value.reduce((sum, segment) => sum + segment.words.length, 0)
  return <aside className="card tools">
    <div className="thead"><span aria-hidden="true">🛠</span><b>{t('tools_title')}</b>
      <button type="button" className="iconbtn" onClick={onClose} aria-label="✕">✕</button></div>
    <div className="tabs">
      <button type="button" className={tab === 'tools' ? 'on' : ''} onClick={() => setTab('tools')}>{t('tools_title')}</button>
      <button type="button" className={tab === 'files' ? 'on' : ''} onClick={() => setTab('files')}>{t('tools_files')}</button>
    </div>
    {tab === 'tools' ? <>
      <div className="tsec">{t('tools_basic')}</div>
      <div className="tool"><div className="ti">✦</div><div className="tx"><b>{t('tool_smart_t')}</b><p>{t('tool_smart_d')}</p></div>
        <Switch label={t('tool_smart_t')} on={settings.normalizationEnabled} onFlip={() => { settings.normalizationEnabled = !settings.normalizationEnabled }} /></div>
      <div className="tool"><div className="ti">📖</div><div className="tx"><b>{t('tool_dict_t')}</b><p>{t('tool_dict_d')}</p></div>
        <Switch label={t('tool_dict_t')} on={settings.dictionaryEnabled} onFlip={() => { settings.dictionaryEnabled = !settings.dictionaryEnabled }} /></div>
      <div className="tsec">{t('tools_adv')}</div>
      <div className="tool"><div className="ti">◐</div><div className="tx"><b>{t('tool_theme_t')}</b><p>{t('tool_theme_d')}</p></div></div>
      <Segments value={settings.theme} onPick={value => { settings.theme = value }}
        options={[{ value: 'light', label: t('theme_light') }, { value: 'dark', label: t('theme_dark') }]} />
      <div className="tool"><div className="ti">🌐</div><div className="tx"><b>{t('lang_label')}</b><p>{t('tool_lang_d')}</p></div></div>
      <Segments value={language.value} onPick={value => { language.value = value }}
        options={[{ value: 'auto', label: t('lang_auto') }, { value: 'fa', label: t('lang_fa') }, { value: 'en', label: t('lang_en') }]} />
    </> : <>
      <div className="tsec">{t('tools_files')}</div>
      <div className="file-row"><div className="fi">▦</div><div><b>{t('cur_file')}</b><small dir="auto">{fileName.value || t('sess_none')}</small></div></div>
      <div className="file-row"><div className="fi">◉</div><div><b>{t('cur_source')}</b><small>{source.value ?? t('sess_none')}</small></div></div>
      <div className="file-row"><div className="fi">≡</div><div><b>{t('stat_segments')}</b><small>{committed.value.length}</small></div></div>
      <div className="file-row"><div className="fi">✎</div><div><b>{t('stat_words')}</b><small>{words}</small></div></div>
      <div style={{ marginTop: 12 }}><ExportControl disabled={!committed.value.length} /></div>
    </>}
  </aside>
}
