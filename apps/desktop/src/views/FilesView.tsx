import { t, stateLabel, statusMessage } from '../i18n'
import { action, active, audio, currentLanguage, fileName, hasTranscript, language, notice, source, status } from '../store'
import { useStoreRevision } from '../react-store'
import TranscriptPanel from '../components/TranscriptPanel'
import { Select } from '../components/Select'

export default function FilesView() {
  useStoreRevision()
  const s = status.value
  const message = statusMessage(s)
  const busy = active.value && source.value === 'file' && fileName.value !== '' && s.code !== 'choose_file'
  const showTranscript = hasTranscript.value || audio.seconds > 0 || notice.value !== ''
  return <>
    <div className="mhead"><div><h1>{t('nav_files')}</h1><p>{t('home_files_desc')}</p></div>
      <div className="hact"><span className={`chip${s.state === 'error' ? ' bad' : ''}`}>{stateLabel(s.state)}</span>
        <button type="button" className="pillbtn" disabled={active.value} onClick={() => void action('transcribe_file')}>⤒ {t('files_choose')}</button></div></div>
    <div className="strip"><span>▦</span><b>{t('file_ready')}</b><span className="beta">{t('beta')}</span></div>
    <div className="center">
      {busy
        ? <div className="drop"><div className="fic">◌</div><h3 dir="auto">{fileName.value}</h3><p>{message || stateLabel(s.state)}</p>
            <div className="cta"><button type="button" className="pillbtn red" onClick={() => void action('stop_recording')}>{t('cancel')}</button></div></div>
        : <div className="drop"><div className="fic">▦</div><h3>{t('drop_t')}</h3><p>{t('drop_s')}</p>
            <div className="fmts"><span>WAV</span><span>MP3</span><span>M4A</span><span>FLAC</span><span>MP4</span><span>OPUS</span></div></div>}
      <div className="ctl-row"><div className="field"><label htmlFor="file-language">{t('lang_label')}</label>
        <Select id="file-language" value={language.value} disabled={active.value}
          items={[{ value: 'auto', label: t('lang_auto') }, { value: 'fa', label: t('lang_fa') }, { value: 'en', label: t('lang_en') }]}
          onValueChange={value => { language.value = value }} /></div></div>
      <div className="cta"><button type="button" className="pillbtn big" disabled={active.value} onClick={() => void action('transcribe_file')}>⤒ {t('files_choose')}</button></div>
      {message !== '' && <p className={`message${s.state === 'error' ? ' error' : ''}`} role="status">{message}
        {source.value === 'file' && /\.wma$/i.test(fileName.value) && s.state === 'error' && <> {t('files_wma_error')}</>}</p>}
      {currentLanguage.value !== '' && <p className="hint">{t('engine_language')}: <bdi className="mono" dir="ltr">{currentLanguage.value}</bdi></p>}
      {showTranscript && <><TranscriptPanel emptyText={t('empty_file')} /><p className="hint">{t('privacy_note')}</p></>}
    </div>
  </>
}
