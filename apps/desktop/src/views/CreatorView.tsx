import { useState } from 'react'
import { openUrl } from '@tauri-apps/plugin-opener'
import { t } from '../i18n'
import { isDesktop, settings } from '../store'
import { useStoreRevision } from '../react-store'
import { version } from '../../../../package.json'

const TG = 'https://t.me/alimehraban2237'

export default function CreatorView() {
  useStoreRevision()
  const [copied, setCopied] = useState(false)
  async function openTelegram() {
    if (isDesktop) {
      try { await openUrl(TG); return } catch { /* fall through to window.open */ }
    }
    window.open(TG, '_blank', 'noopener')
  }
  async function copyId() {
    try { await navigator.clipboard.writeText('@alimehraban2237'); setCopied(true) } catch { setCopied(false) }
  }
  return <>
    <div className="mhead"><div><h1>{t('cr_t')}</h1><p>{t('cr_s')}</p></div></div>
    <div className="center"><div className="creator">
      <div className="avatar">{settings.locale === 'fa' ? 'ع' : 'A'}</div>
      <h2>{settings.locale === 'fa' ? 'علی مهربان' : 'Ali Mehraban'}</h2>
      <div className="role">{t('role')}</div>
      <button type="button" className="tgbtn" onClick={() => void openTelegram()}>✈ {t('via_tg')}</button>
      <div className="tgid"><span dir="ltr">@alimehraban2237</span>
        <button type="button" onClick={() => void copyId()}>{copied ? t('copied') : t('copyid')}</button></div>
      <div className="inforows">
        <div className="inforow"><span>{t('ver')}</span><b dir="ltr">v{version}</b></div>
        <div className="inforow"><span>{t('engine')}</span><b dir="ltr">TinyASR · FA/EN</b></div>
        <div className="inforow"><span>{t('lic')}</span><b dir="ltr">GPL-3.0</b></div>
      </div>
    </div></div>
  </>
}
