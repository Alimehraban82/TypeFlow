import { t } from '../i18n'
import { language, view } from '../store'
import { useStoreRevision } from '../react-store'
import Viz from '../components/Viz'

const cards = [
  { value: 'fa', label: 'lang_fa', desc: 'langdesc_fa' },
  { value: 'auto', label: 'lang_auto', desc: 'langdesc_auto' },
  { value: 'en', label: 'lang_en', desc: 'langdesc_en' },
] as const

export default function HomeView() {
  useStoreRevision()
  const order = ['fa', 'auto', 'en']
  const index = Math.max(0, order.indexOf(language.value))
  function cycle(direction: 1 | -1) {
    language.value = order[(index + direction + order.length) % order.length]
  }
  function goLive() { view.value = 'live' }
  return <>
    <div className="mhead"><div><h1>{t('home_title')}</h1><p>{t('home_intro')}</p></div>
      <div className="hact"><button type="button" className="pillbtn" onClick={goLive}>◉ {t('home_start_live')}</button></div></div>
    <div className="strip"><span>◉</span><b>{t('mic_ready')}</b><span className="beta">{t('beta')}</span>
      <span className="ics"><button type="button" tabIndex={-1}>⤴</button><button type="button" tabIndex={-1}>⎘</button><button type="button" tabIndex={-1}>⋮</button></span></div>
    <div className="center">
      <Viz live={false} onTap={goLive} />
      <div className="choose">{t('choose_lang')}</div>
      <div className="car"><button type="button" className="car-btn" onClick={() => cycle(-1)} aria-label="‹">‹</button>
        {cards.map(card => <div key={card.value} role="button" tabIndex={0}
          className={language.value === card.value ? 'voice sel' : 'voice dim'}
          onClick={() => { language.value = card.value }}
          onKeyDown={event => { if (event.key === 'Enter') language.value = card.value }}>
          <h3>{t(card.label)}</h3><p>{t(card.desc)}</p></div>)}
        <button type="button" className="car-btn" onClick={() => cycle(1)} aria-label="›">›</button></div>
      <div className="cta"><button type="button" className="pillbtn big" onClick={goLive}>＋ {t('home_start_live')}</button>
        <button type="button" className="linkbtn" onClick={() => { view.value = 'files' }}>{t('home_open_file')}</button></div>
    </div>
  </>
}
