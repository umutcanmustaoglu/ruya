import { type FormEvent, useMemo, useState } from 'react'
import { Activity, ArrowRight, BookOpen, Check, ChevronDown, Clock3, CloudMoon, Flame, Moon, Plus, Search, Sparkles, Trash2, TrendingUp, X } from 'lucide-react'

type Entry = { id: string; date: string; screen: number; meal: number; sleep: number; stress: number; recall: number; dream: string; remembered: boolean }
type FormState = Pick<Entry, 'screen' | 'meal' | 'sleep' | 'stress' | 'dream' | 'remembered'>
const STORAGE_KEY = 'ruya-izleri.entries.v1'
const today = new Date().toISOString().slice(0, 10)
const starter: Entry[] = [
  { id: 'demo-1', date: today, screen: 25, meal: 3.5, sleep: 7.5, stress: 3, recall: 78, dream: 'Bir sahil kasabasında kaybolduğumu gördüm. Her yer sakindi.', remembered: true },
  { id: 'demo-2', date: new Date(Date.now() - 86400000).toISOString().slice(0, 10), screen: 90, meal: 1.5, sleep: 5.5, stress: 7, recall: 36, dream: '', remembered: false },
  { id: 'demo-3', date: new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10), screen: 40, meal: 3, sleep: 8, stress: 4, recall: 72, dream: 'Eski okul koridorlarında dolaşıyordum.', remembered: true },
]
const emptyForm: FormState = { screen: 30, meal: 3, sleep: 7.5, stress: 4, dream: '', remembered: false }

function loadEntries(): Entry[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) as Entry[] : starter
  } catch { return starter }
}
function predict({ screen, meal, sleep, stress }: FormState) {
  // Interpretable demo estimate inspired by the notebook's four input features.
  const raw = 43 + (sleep - 6) * 8 + (meal - 2) * 4 - screen * 0.32 - (stress - 5) * 4
  return Math.round(Math.max(0, Math.min(100, raw)))
}
function countStreak(items: Entry[]) {
  const dates = new Set(items.map((entry) => entry.date))
  let count = 0
  const cursor = new Date(`${today}T12:00:00`)
  while (dates.has(cursor.toISOString().slice(0, 10))) {
    count += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return count
}
function dateLabel(value: string, short = false) {
  return new Intl.DateTimeFormat('tr-TR', short ? { day: 'numeric', month: 'short' } : { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${value}T12:00:00`))
}
function App() {
  const [entries, setEntries] = useState<Entry[]>(loadEntries)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [notice, setNotice] = useState('')
  const [activeTab, setActiveTab] = useState<'overview' | 'diary'>('overview')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const ordered = useMemo(() => [...entries].sort((a, b) => b.date.localeCompare(a.date)), [entries])
  const filtered = ordered.filter((e) => !search || e.dream.toLocaleLowerCase('tr').includes(search.toLocaleLowerCase('tr')))
  const average = entries.length ? Math.round(entries.reduce((sum, e) => sum + e.recall, 0) / entries.length) : 0
  const remembered = entries.filter((e) => e.remembered).length
  const streak = countStreak(entries)
  const currentPrediction = predict(form)
  const addEntry = (event: FormEvent) => {
    event.preventDefault()
    const entry: Entry = { ...form, id: crypto.randomUUID(), date: today, recall: predict(form), remembered: form.remembered }
    const next = [entry, ...entries]
    setEntries(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setShowForm(false)
    setNotice('Bu gece için kaydın eklendi. Rüya günlüğün güncellendi.'); window.setTimeout(() => setNotice(''), 4500)
    setForm(emptyForm)
  }
  const deleteEntry = (id: string) => {
    const next = entries.filter((entry) => entry.id !== id)
    setEntries(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }
  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((old) => ({ ...old, [key]: value }))

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#top" aria-label="Rüya İzleri ana sayfa"><span className="brand-mark"><Moon size={20} fill="currentColor" /></span><span>rüya<span className="brand-light">izleri</span><small>UYKU GÜNLÜĞÜN</small></span></a>
      <div className="side-label">MENÜ</div>
      <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}><Activity size={18} /> Genel Bakış</button>
      <button className={`nav-item ${activeTab === 'diary' ? 'active' : ''}`} onClick={() => setActiveTab('diary')}><BookOpen size={18} /> Rüya Günlüğüm <span className="nav-count">{entries.length}</span></button>
      <div className="sidebar-bottom"><div className="moon-card"><span className="moon-card-icon"><CloudMoon size={20} /></span><strong>Rüyalarını hatırla.</strong><p>Sabah uyandığında birkaç kelime bile yeter.</p><button onClick={() => { setActiveTab('diary'); setShowForm(true) }}>Günlüğe yaz <ArrowRight size={14} /></button><span className="moon-deco">☾</span></div><div className="privacy-note"><span className="privacy-dot" /> Kayıtların bu cihazda saklanır</div></div>
    </aside>

    <main id="top" className="main-content">
      <header className="topbar"><div className="breadcrumb">ÇALIŞMA ALANIM <span>/</span> <b>{activeTab === 'overview' ? 'GENEL BAKIŞ' : 'RÜYA GÜNLÜĞÜM'}</b></div><div className="profile"><span className="profile-avatar">U</span><span className="profile-name">Uyku yolcusu</span><ChevronDown size={15} /></div></header>
      <div className="page-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" /> {dateLabel(today).toLocaleUpperCase('tr-TR')}</div><h1>{activeTab === 'overview' ? <>Günaydın, <em>Uyku yolcusu.</em></> : <>Rüya <em>günlüğün.</em></>}</h1><p className="welcome-copy">{activeTab === 'overview' ? 'Gece nasıl geçti? Küçük notlar, zamanla büyük farkındalıklar yaratır.' : 'Hatırladığın rüyaları ve uyku öncesi alışkanlıklarını burada biriktir.'}</p></div><button className="primary-button" onClick={() => setShowForm(true)}><Plus size={17} /> Bu geceyi kaydet</button></section>

        {notice && <div className="notice"><Check size={17} />{notice}<button onClick={() => setNotice('')} aria-label="Bildirimi kapat"><X size={16}/></button></div>}
        {activeTab === 'overview' ? <>
          <section className="stats-grid">
            <article className="stat-card"><div className="stat-heading">HATIRLAMA ORTALAMAN <span className="stat-icon lilac"><Sparkles size={17}/></span></div><div className="stat-value">%{average}<small>/ 100</small></div><div className="stat-foot"><span className="trend"><TrendingUp size={13}/> {entries.length} gece</span> kayıtlı ortalaman</div></article>
            <article className="stat-card"><div className="stat-heading">HATIRLANAN RÜYALAR <span className="stat-icon peach"><CloudMoon size={17}/></span></div><div className="stat-value">{remembered}<small> rüya</small></div><div className="stat-foot">Günlüğüne not ettiğin anılar</div></article>
            <article className="stat-card"><div className="stat-heading">GÜNLÜK SERİSİ <span className="stat-icon yellow"><Flame size={17}/></span></div><div className="stat-value">{streak}<small> gün</small></div><div className="stat-foot">Kendine ayırdığın sessiz anlar</div></article>
          </section>
          <section className="content-grid">
            <div className="panel trend-panel"><div className="panel-title-row"><div><div className="section-kicker">KÜÇÜK ADIMLAR</div><h2>Hatırlama yolculuğun</h2></div><span className="period-pill">Son 7 gün <ChevronDown size={13}/></span></div><div className="chart-area"><div className="chart-y"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div className="chart-main"><div className="chart-gridlines"><i/><i/><i/><i/><i/></div><div className="bars">{[...ordered].slice(0, 7).reverse().map((entry, i) => <div className="bar-column" key={entry.id}><div className="bar-value">{entry.recall}%</div><div className="bar" style={{ height: `${Math.max(7, entry.recall)}%`, opacity: .48 + i * .075 }} /><span>{dateLabel(entry.date, true)}</span></div>)}{ordered.length < 3 && <div className="chart-empty">Yeni kayıtların burada görünür</div>}</div></div></div><div className="chart-legend"><i/> Rüya hatırlama oranı <span>• Deneysel tahmin</span></div></div>
            <div className="panel insight-panel"><div className="section-kicker">BU GECE İÇİN</div><h2>Kendine küçük bir alan aç.</h2><p>Yatmadan önce ekranı biraz erken bırakmak, güne daha sakin bir geçiş yapmana yardımcı olabilir.</p><div className="insight-divider"/><div className="insight-item"><span><Clock3 size={17}/></span><div><b>Yavaşlamak için</b><small>Uyumadan 30 dk önce ekran molası</small></div></div><div className="insight-item"><span><BookOpen size={17}/></span><div><b>Sabah ilk iş</b><small>Aklında kalanları hemen not et</small></div></div><div className="gentle-note"><Sparkles size={15}/> Her gece farklıdır. Kendini yargılama.</div></div>
          </section>
          <section className="panel journal-panel"><div className="panel-title-row"><div><div className="section-kicker">SON NOTLARIN</div><h2>Günlüğünden</h2></div><button className="text-button" onClick={() => setActiveTab('diary')}>Tümünü gör <ArrowRight size={15}/></button></div><EntryList entries={ordered.slice(0, 3)} onDelete={deleteEntry}/></section>
          <div className="disclaimer"><span>✳</span><p><b>Bir hatırlatma:</b> Yüzde değerleri küçük bir örnek veriyle hazırlanmış deneysel tahminlerdir; uyku veya sağlık ölçümü değildir. Her insanın rüya deneyimi kendine özgüdür.</p></div>
        </> : <>
          <div className="diary-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rüyalarında ara..." /></div><span className="entry-total">{entries.length} kayıt</span></div>
          <section className="panel journal-panel diary-list-panel"><div className="panel-title-row"><div><div className="section-kicker">ZAMAN İÇİNDE BİRİKENLER</div><h2>Tüm notların</h2></div></div><EntryList entries={filtered} onDelete={deleteEntry}/></section>
          <div className="disclaimer"><span>✳</span><p>Günlük kayıtların sadece bu tarayıcıda saklanır. Tarayıcı verilerini temizlersen kayıtların silinebilir.</p></div>
        </>}
        <footer className="footer"><span>RÜYA İZLERİ <i>·</i> KENDİNİ KEŞFETME YOLCULUĞUN</span><span>Verilerin bu cihazda kalır <span className="privacy-dot" /></span></footer>
      </div>
    </main>

    {showForm && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowForm(false) }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><div className="section-kicker">YENİ GÜNLÜK KAYDI</div><h2 id="modal-title">Bu gece nasıl geçti?</h2></div><button className="icon-button" onClick={() => setShowForm(false)} aria-label="Kapat"><X size={19}/></button></div><p className="modal-copy">Hatırladığın kadarını yaz. Bütün alanları dilediğin gibi doldurabilirsin.</p><form onSubmit={addEntry}>
      <div className="form-grid"><label className="field">Uyumadan önce ekran süresi <span className="field-input"><input type="number" min="0" max="300" value={form.screen} onChange={(e) => update('screen', Number(e.target.value))}/><small>dakika</small></span></label><label className="field">Son öğün ile uyku arası <span className="field-input"><input type="number" min="0" max="12" step="0.5" value={form.meal} onChange={(e) => update('meal', Number(e.target.value))}/><small>saat</small></span></label><label className="field">Uyku süresi <span className="field-input"><input type="number" min="0" max="16" step="0.5" value={form.sleep} onChange={(e) => update('sleep', Number(e.target.value))}/><small>saat</small></span></label><label className="field">Bugünkü stres seviyesi <span className="range-row"><input type="range" min="1" max="10" value={form.stress} onChange={(e) => update('stress', Number(e.target.value))}/><b>{form.stress}<small> / 10</small></b></span></label></div>
      <label className="field dream-field">Aklında kalan bir şey var mı?<textarea value={form.dream} onChange={(e) => update('dream', e.target.value)} placeholder="Bir renk, bir his, kısa bir sahne..."></textarea></label>
      <label className="check-row"><input type="checkbox" checked={form.remembered} onChange={(e) => update('remembered', e.target.checked)}/><span className="fake-check"><Check size={13}/></span>Bu sabah bir rüya hatırladım</label>
      <div className="prediction-preview"><span className="preview-icon"><Sparkles size={17}/></span><div><b>Tahmini hatırlama oranı</b><small>Deneysel, yaklaşık bir gösterge</small></div><strong>%{currentPrediction}</strong></div>
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Vazgeç</button><button type="submit" className="primary-button"><Check size={16}/> Kaydı ekle</button></div>
    </form></section></div>}
  </div>
}

function EntryList({ entries, onDelete }: { entries: Entry[]; onDelete: (id: string) => void }) {
  if (!entries.length) return <div className="empty-state"><span><Moon size={23}/></span><b>Henüz burada bir not yok</b><p>Hatırladıkların zamanla burada birikecek.</p></div>
  return <div className="entry-list">{entries.map((entry) => <article className="entry-row" key={entry.id}><div className="entry-date"><span className="entry-date-icon"><Moon size={17}/></span><div><b>{dateLabel(entry.date)}</b><small>{entry.remembered ? 'Bir rüya hatırladın' : 'Rüya hatırlanmadı'}</small></div></div><div className="entry-snippet">{entry.dream || <span className="muted">Bu gece için kısa not yok.</span>}</div><div className="entry-score"><span className="score-track"><i style={{ width: `${entry.recall}%` }}/></span><b>%{entry.recall}</b></div><button className="delete-button" onClick={() => onDelete(entry.id)} aria-label="Kaydı sil"><Trash2 size={16}/></button></article>)}</div>
}

export default App
