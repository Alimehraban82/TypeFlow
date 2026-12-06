import { t, stateLabel, statusMessage } from '../i18n'
import { action, active, captionPublishFailed, captionTarget, isRecording, language, operation, retryCaptionPublish, source, status } from '../store'
import { useStoreRevision } from '../react-store'
import Viz from '../components/Viz'
import Segments from '../components/Segments'
import TranscriptPanel from '../components/TranscriptPanel'
import { Select } from '../components/Select'

export default function LiveView() {
  useStoreRevision()
  const s = status.value
  const recording = isRecording.value && source.value === 'live'
  const capping = source.value === 'system' && active.value
  function toggleRec() {
    if (operation.value) return
    if (recording) void action('stop_recording')
    else if (!active.value) void action('start_recording')
  }
  return <>
    <div className="mhead"><div><h1>{t('nav_live')}</h1><p>{recording ? t('code_recording') : t('live_intro')}</p></div>
      <div className="hact">{recording
        ? <button type="button" className="pillbtn red" disabled={operation.value} onClick={() => void action('stop_recording')}>■ {t('stop_recording')}</button>
        : <button type="button" className="pillbtn" disabled={active.value} onClick={() => void action('start_recording')}>◉ {t('start_recording')}</button>}</div></div>
    <div className="strip"><span>◉</span><b>{t('mic_ready')}</b><span className="beta">{t('beta')}</span>
      <span className="ics"><span className={`chip${recording ? ' rec' : ''}`}>{stateLabel(s.state)}</span></span></div>
    <div className="center">
      <Viz live={recording} onTap={toggleRec} />
      <p className="hint">{t('viz_hint')}</p>
      <div className="cta">
        {recording
          ? <button type="button" className="pillbtn big red" disabled={operation.value} onClick={() => void action('stop_recording')}>■ {t('stop_recording')}</button>
          : <button type="button" className="pillbtn big" disabled={active.value} onClick={() => void action('start_recording')}>＋ {t('start_recording')}</button>}
      </div>
      <div className="ctl-row"><div className="field"><label htmlFor="live-language">{t('lang_label')}</label>
        <Select id="live-language" value={language.value} disabled={active.value}
          items={[{ value: 'auto', label: t('lang_auto') }, { value: 'fa', label: t('lang_fa') }, { value: 'en', label: t('lang_en') }]}
          onValueChange={value => { language.value = value }} /></div></div>
      {statusMessage(s) !== '' && source.value !== 'system' && <p className={`message${s.state === 'error' ? ' error' : ''}`} role="status">{statusMessage(s)}</p>}
      <section className="panel caption-card" aria-labelledby="cap-h">
        <div className="panel-head"><h2 id="cap-h">▤ {t('caption_title')}</h2>
          {source.value === 'system' && <span className={`chip${isRecording.value ? ' rec' : ''}`}>{stateLabel(s.state)}</span>}</div>
        <div className="cap-body">
          <p className="hint">{t('caption_desc')}</p>
          <Segments value={captionTarget.value} onPick={value => { captionTarget.value = value }}
            options={[{ value: 'original', label: t('caption_original') }, { value: 'fa', label: t('lang_fa') }, { value: 'en', label: t('lang_en') }]} />
          {capping
            ? <button type="button" className="pillbtn red" disabled={operation.value} onClick={() => void action('stop_recording')}>■ {t('caption_stop')}</button>
            : <button type="button" className="pillbtn" disabled={active.value} onClick={() => void action('start_system')}>▤ {t('caption_open')}</button>}
          {captionPublishFailed.value && <div role="status" aria-live="polite"><p className="message error">{t('caption_publish_failed')}</p>
            <button type="button" className="linkbtn" onClick={retryCaptionPublish}>{t('caption_publish_retry')}</button></div>}
          {source.value === 'system' && statusMessage(s) !== '' && <p className={`message${s.state === 'error' ? ' error' : ''}`} role="status">{statusMessage(s)}</p>}
          {captionTarget.value !== 'original' && <p className="hint">{t('caption_setup')}</p>}
        </div>
      </section>
      <TranscriptPanel emptyText={t('empty_live')} />
      <p className="hint">{t('privacy_note')}</p>
    </div>
  </>
}
