import { useState, useEffect, useCallback } from 'react'

// ── Public site URL — update VITE_PUBLIC_SITE_URL in .env after Vercel deployment ──
const PUBLIC_SITE_URL = import.meta.env.VITE_PUBLIC_SITE_URL || 'http://localhost:5173'
import { signOut, getAllSettings, saveSettings, getStats, saveStat, deleteStat,
  getPrograms, saveProgram, deleteProgram, getTeam, saveMember, deleteMember,
  getNews, saveArticle, deleteArticle, getTestimonials, saveTestimonial,
  deleteTestimonial, getPartners, savePartner, deletePartner,
  uploadImage, getGallery, saveGalleryItem, deleteGalleryItem
} from '../lib/supabase.js'

// ── Toast ────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([])
  const add = (msg, type = 'success') => {
    const id = Date.now()
    setToasts(t => [...t, { id, msg, type }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500)
  }
  return { toasts, toast: add }
}

function ToastContainer({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          {t.type === 'success' ? '✓' : '✕'} {t.msg}
        </div>
      ))}
    </div>
  )
}

// ── Modal ────────────────────────────────────────────────────
function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{title}</span>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ── NAV ITEMS ────────────────────────────────────────────────
const NAV = [
  { id:'overview',      label:'Overview',      icon:'📊' },
  { id:'hero',          label:'Hero Section',  icon:'🏠' },
  { id:'stats',         label:'Impact Stats',  icon:'📈' },
  { id:'programs',      label:'Programs',      icon:'🌱' },
  { id:'team',          label:'Team Members',  icon:'👥' },
  { id:'news',          label:'News & Blog',   icon:'📰' },
  { id:'testimonials',  label:'Testimonials',  icon:'💬' },
  { id:'partners',      label:'Partners',      icon:'🤝' },
  { id:'gallery',       label:'Gallery',       icon:'🖼️'  },
  { id:'contact',       label:'Contact Info',  icon:'📞' },
]

// ── OVERVIEW PANEL ───────────────────────────────────────────
function OverviewPanel({ counts }) {
  const items = [
    { label:'Programs',     val: counts.programs,     icon:'🌱' },
    { label:'Team Members', val: counts.team,         icon:'👥' },
    { label:'News Articles',val: counts.news,         icon:'📰' },
    { label:'Testimonials', val: counts.testimonials, icon:'💬' },
    { label:'Partners',     val: counts.partners,     icon:'🤝' },
    { label:'Gallery Items',val: counts.gallery,      icon:'🖼️'  },
  ]
  return (
    <>
      <div className="stats-row">
        {items.map(i => (
          <div className="stat-tile" key={i.label}>
            <div style={{fontSize:'1.5rem', marginBottom:'4px'}}>{i.icon}</div>
            <div className="stat-tile-num">{i.val ?? '–'}</div>
            <div className="stat-tile-label">{i.label}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">Quick links</div>
        <div className="card-sub">View your live website</div>
        <a href={PUBLIC_SITE_URL} target="_blank" rel="noreferrer" className="btn btn-secondary">
          Open public website →
        </a>
      </div>
      <div className="card">
        <div className="card-title">Getting started</div>
        <ul style={{paddingLeft:'1.25rem', lineHeight:2, fontSize:'0.875rem', color:'#555'}}>
          <li>Go to <strong>Hero Section</strong> to update the homepage headline and background image</li>
          <li>Use <strong>Impact Stats</strong> to update the animated numbers on the homepage</li>
          <li>Add or edit programs under <strong>Programs</strong></li>
          <li>Upload team photos under <strong>Team Members</strong></li>
          <li>Publish news articles under <strong>News & Blog</strong></li>
        </ul>
      </div>
    </>
  )
}

// ── HERO PANEL ───────────────────────────────────────────────
function HeroPanel({ toast }) {
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => { getAllSettings().then(setForm) }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleImageUpload = async (e, key) => {
    const file = e.target.files[0]; if (!file) return
    try {
      const url = await uploadImage(file, 'hero')
      set(key, url)
      toast('Image uploaded!')
    } catch { toast('Image upload failed', 'error') }
  }

  const save = async () => {
    setSaving(true)
    const { error } = await saveSettings(form)
    setSaving(false)
    error ? toast('Save failed', 'error') : toast('Hero section saved!')
  }

  const F = (label, key, type = 'text', rows) => (
    <div className="field">
      <label>{label}</label>
      {rows
        ? <textarea rows={rows} value={form[key] || ''} onChange={e => set(key, e.target.value)} />
        : <input type={type} value={form[key] || ''} onChange={e => set(key, e.target.value)} />
      }
    </div>
  )

  return (
    <div className="card">
      <div className="card-title">Hero Section</div>
      <div className="card-sub">This is the first thing visitors see. Make it count.</div>
      {F('Main headline', 'hero_headline')}
      {F('Sub-headline', 'hero_subline', 'text', 3)}
      <div className="two-col">
        {F('Primary button text', 'hero_cta_primary')}
        {F('Secondary button text', 'hero_cta_secondary')}
      </div>
      <div className="field">
        <label>Hero background image</label>
        {form.hero_image_url && (
          <img src={form.hero_image_url} alt="Hero" style={{width:'100%', height:180, objectFit:'cover', borderRadius:6, marginBottom:8}} />
        )}
        <div className="upload-zone" onClick={() => document.getElementById('hero-img').click()}>
          <div style={{fontSize:'1.75rem'}}>📷</div>
          <p>Click to upload hero image</p>
          <span>JPG or PNG · Max 5MB · Recommended 1920×1080px</span>
        </div>
        <input id="hero-img" type="file" accept="image/*" hidden onChange={e => handleImageUpload(e, 'hero_image_url')} />
      </div>
      <button className="btn btn-primary" onClick={save} disabled={saving}>
        {saving ? 'Saving…' : 'Save hero section'}
      </button>
    </div>
  )
}

// ── STATS PANEL ──────────────────────────────────────────────
function StatsPanel({ toast }) {
  const [stats, setStats] = useState([])
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})

  const load = useCallback(() => getStats().then(r => setStats(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (s = {}) => { setForm(s); setModal('edit') }

  const save = async () => {
    const { error } = await saveStat(form)
    if (error) { toast('Save failed', 'error'); return }
    toast('Stat saved!'); setModal(null); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this stat?')) return
    await deleteStat(id); toast('Stat deleted'); load()
  }

  return (
    <>
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1rem'}}>
          <div>
            <div className="card-title">Impact Statistics</div>
            <div className="card-sub">These appear as animated counters on the homepage.</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit({ suffix:'+', sort_order: stats.length + 1 })}>+ Add stat</button>
        </div>
        {stats.map(s => (
          <div className="list-item" key={s.id}>
            <div className="list-icon">📈</div>
            <div className="list-info">
              <div className="list-name">{s.label}</div>
              <div className="list-sub">{s.value.toLocaleString()}{s.suffix}</div>
            </div>
            <div className="list-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(s)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(s.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit stat' : 'Add stat'} onClose={() => setModal(null)}>
          <div className="two-col">
            <div className="field"><label>Number value</label><input type="number" value={form.value || ''} onChange={e => setForm(f=>({...f,value:+e.target.value}))} /></div>
            <div className="field"><label>Suffix (e.g. +)</label><input value={form.suffix || ''} onChange={e => setForm(f=>({...f,suffix:e.target.value}))} /></div>
          </div>
          <div className="field"><label>Label (e.g. Women Supported)</label><input value={form.label || ''} onChange={e => setForm(f=>({...f,label:e.target.value}))} /></div>
          <div className="field"><label>Sort order</label><input type="number" value={form.sort_order || 0} onChange={e => setForm(f=>({...f,sort_order:+e.target.value}))} /></div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── PROGRAMS PANEL ───────────────────────────────────────────
function ProgramsPanel({ toast }) {
  const [items,  setItems]  = useState([])
  const [modal,  setModal]  = useState(null)
  const [form,   setForm]   = useState({})

  const load = useCallback(() => getPrograms().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (p = {}) => { setForm({ status:'active', sort_order: items.length+1, ...p }); setModal('edit') }

  const save = async () => {
    const { error } = await saveProgram(form)
    if (error) { toast('Save failed','error'); return }
    toast('Program saved!'); setModal(null); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this program?')) return
    await deleteProgram(id); toast('Program deleted'); load()
  }

  const toggleStatus = async (p) => {
    await saveProgram({ ...p, status: p.status === 'active' ? 'draft' : 'active' })
    load()
  }

  return (
    <>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div>
            <div className="card-title">Program Areas</div>
            <div className="card-sub">Manage the programs shown in the "Our Work" section.</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit()}>+ Add program</button>
        </div>
        {items.map(p => (
          <div className="list-item" key={p.id}>
            <div className="list-icon">🌱</div>
            <div className="list-info">
              <div className="list-name">{p.title}</div>
              <div className="list-sub" style={{WebkitLineClamp:1, overflow:'hidden', display:'-webkit-box', WebkitBoxOrient:'vertical'}}>{p.description}</div>
            </div>
            <div className="list-actions">
              <span className={`badge ${p.status === 'active' ? 'badge-green' : 'badge-yellow'}`}>{p.status}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => toggleStatus(p)}>{p.status === 'active' ? 'Hide' : 'Show'}</button>
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit program' : 'Add program'} onClose={() => setModal(null)}>
          <div className="field"><label>Program title</label><input value={form.title || ''} onChange={e => setForm(f=>({...f,title:e.target.value}))} /></div>
          <div className="field"><label>Description</label><textarea rows={4} value={form.description || ''} onChange={e => setForm(f=>({...f,description:e.target.value}))} /></div>
          <div className="two-col">
            <div className="field"><label>Status</label><select value={form.status||'active'} onChange={e => setForm(f=>({...f,status:e.target.value}))}><option value="active">Active</option><option value="draft">Draft</option></select></div>
            <div className="field"><label>Sort order</label><input type="number" value={form.sort_order||0} onChange={e => setForm(f=>({...f,sort_order:+e.target.value}))} /></div>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── TEAM PANEL ───────────────────────────────────────────────
function TeamPanel({ toast }) {
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})

  const load = useCallback(() => getTeam().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (m = {}) => { setForm({ visible:true, sort_order: items.length+1, ...m }); setModal('edit') }

  const handlePhoto = async (e) => {
    const file = e.target.files[0]; if (!file) return
    try {
      const url = await uploadImage(file, 'team')
      setForm(f => ({...f, photo_url: url}))
      toast('Photo uploaded!')
    } catch { toast('Upload failed','error') }
  }

  const save = async () => {
    const { error } = await saveMember(form)
    if (error) { toast('Save failed','error'); return }
    toast('Team member saved!'); setModal(null); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this team member?')) return
    await deleteMember(id); toast('Member deleted'); load()
  }

  return (
    <>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div>
            <div className="card-title">Team Members</div>
            <div className="card-sub">Manage staff and leadership profiles shown on the website.</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit()}>+ Add member</button>
        </div>
        {items.map(m => (
          <div className="list-item" key={m.id}>
            <div className="list-icon" style={{overflow:'hidden',padding:0}}>
              {m.photo_url
                ? <img src={m.photo_url} alt={m.name} style={{width:'100%',height:'100%',objectFit:'cover'}} />
                : <span style={{color:'#D4A017', fontSize:'1.2rem'}}>👤</span>
              }
            </div>
            <div className="list-info">
              <div className="list-name">{m.name}</div>
              <div className="list-sub">{m.role}</div>
            </div>
            <div className="list-actions">
              <span className={`badge ${m.visible ? 'badge-green' : 'badge-gray'}`}>{m.visible ? 'Visible' : 'Hidden'}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(m)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(m.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit team member' : 'Add team member'} onClose={() => setModal(null)}>
          <div className="two-col">
            <div className="field"><label>Full name</label><input value={form.name||''} onChange={e=>setForm(f=>({...f,name:e.target.value}))} /></div>
            <div className="field"><label>Role / Title</label><input value={form.role||''} onChange={e=>setForm(f=>({...f,role:e.target.value}))} /></div>
          </div>
          <div className="field"><label>Bio</label><textarea rows={4} value={form.bio||''} onChange={e=>setForm(f=>({...f,bio:e.target.value}))} /></div>
          <div className="field">
            <label>Profile photo</label>
            {form.photo_url && <img src={form.photo_url} alt="" style={{width:80,height:80,objectFit:'cover',borderRadius:'50%',marginBottom:8}} />}
            <div className="upload-zone" onClick={() => document.getElementById('team-photo').click()}>
              <p>Click to upload photo</p>
              <span>JPG or PNG · Square recommended</span>
            </div>
            <input id="team-photo" type="file" accept="image/*" hidden onChange={handlePhoto} />
          </div>
          <div className="two-col">
            <div className="field"><label>Email (optional)</label><input type="email" value={form.email||''} onChange={e=>setForm(f=>({...f,email:e.target.value}))} /></div>
            <div className="field"><label>Sort order</label><input type="number" value={form.sort_order||0} onChange={e=>setForm(f=>({...f,sort_order:+e.target.value}))} /></div>
          </div>
          <div className="field">
            <label>Visibility</label>
            <select value={form.visible ? 'true' : 'false'} onChange={e=>setForm(f=>({...f,visible:e.target.value==='true'}))}>
              <option value="true">Visible on website</option>
              <option value="false">Hidden</option>
            </select>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── NEWS PANEL ───────────────────────────────────────────────
function NewsPanel({ toast }) {
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})

  const load = useCallback(() => getNews().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (a = {}) => { setForm({ status:'draft', category:'News', ...a }); setModal('edit') }

  const handleCover = async (e) => {
    const file = e.target.files[0]; if (!file) return
    try { const url = await uploadImage(file,'news'); setForm(f=>({...f,cover_image_url:url})); toast('Image uploaded!') }
    catch { toast('Upload failed','error') }
  }

  const save = async () => {
    const slug = form.slug || form.title?.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
    const published_at = form.status === 'published' && !form.published_at ? new Date().toISOString() : form.published_at
    const { error } = await saveArticle({ ...form, slug, published_at })
    if (error) { toast('Save failed','error'); return }
    toast('Article saved!'); setModal(null); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this article?')) return
    await deleteArticle(id); toast('Article deleted'); load()
  }

  const fmt = d => d ? new Date(d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}) : 'Not published'

  return (
    <>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div>
            <div className="card-title">News & Blog Articles</div>
            <div className="card-sub">Publish and manage news on the website.</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit()}>+ New article</button>
        </div>
        {items.map(a => (
          <div className="list-item" key={a.id}>
            <div className="list-icon">📰</div>
            <div className="list-info">
              <div className="list-name">{a.title}</div>
              <div className="list-sub">{a.category} · {fmt(a.published_at)}</div>
            </div>
            <div className="list-actions">
              <span className={`badge ${a.status === 'published' ? 'badge-green' : 'badge-yellow'}`}>{a.status}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(a)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(a.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit article' : 'New article'} onClose={() => setModal(null)}>
          <div className="field"><label>Title</label><input value={form.title||''} onChange={e=>setForm(f=>({...f,title:e.target.value}))} /></div>
          <div className="two-col">
            <div className="field"><label>Category</label><input value={form.category||''} onChange={e=>setForm(f=>({...f,category:e.target.value}))} /></div>
            <div className="field"><label>Status</label>
              <select value={form.status||'draft'} onChange={e=>setForm(f=>({...f,status:e.target.value}))}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
          <div className="field"><label>Excerpt (shown on homepage)</label><textarea rows={3} value={form.excerpt||''} onChange={e=>setForm(f=>({...f,excerpt:e.target.value}))} /></div>
          <div className="field"><label>Full article body</label><textarea rows={8} value={form.body||''} onChange={e=>setForm(f=>({...f,body:e.target.value}))} /></div>
          <div className="field">
            <label>Cover image</label>
            {form.cover_image_url && <img src={form.cover_image_url} alt="" style={{width:'100%',height:120,objectFit:'cover',borderRadius:6,marginBottom:8}} />}
            <div className="upload-zone" onClick={() => document.getElementById('news-img').click()}>
              <p>Click to upload cover image</p>
              <span>JPG or PNG · Recommended 1200×630px</span>
            </div>
            <input id="news-img" type="file" accept="image/*" hidden onChange={handleCover} />
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save article</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── TESTIMONIALS PANEL ───────────────────────────────────────
function TestimonialsPanel({ toast }) {
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})

  const load = useCallback(() => getTestimonials().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (t = {}) => { setForm({ visible:true, sort_order: items.length+1, ...t }); setModal('edit') }

  const save = async () => {
    const { error } = await saveTestimonial(form)
    if (error) { toast('Save failed','error'); return }
    toast('Testimonial saved!'); setModal(null); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this testimonial?')) return
    await deleteTestimonial(id); toast('Deleted'); load()
  }

  return (
    <>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div><div className="card-title">Testimonials</div><div className="card-sub">Quotes shown in the "Voices of Change" section.</div></div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit()}>+ Add quote</button>
        </div>
        {items.map(t => (
          <div className="list-item" key={t.id}>
            <div className="list-icon">💬</div>
            <div className="list-info">
              <div className="list-name">{t.author_name} — {t.author_title}</div>
              <div className="list-sub" style={{WebkitLineClamp:1, overflow:'hidden', display:'-webkit-box', WebkitBoxOrient:'vertical'}}>"{t.quote}"</div>
            </div>
            <div className="list-actions">
              <span className={`badge ${t.visible ? 'badge-green' : 'badge-gray'}`}>{t.visible ? 'Visible' : 'Hidden'}</span>
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(t)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(t.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit testimonial' : 'Add testimonial'} onClose={() => setModal(null)}>
          <div className="field"><label>Quote text</label><textarea rows={4} value={form.quote||''} onChange={e=>setForm(f=>({...f,quote:e.target.value}))} /></div>
          <div className="two-col">
            <div className="field"><label>Name</label><input value={form.author_name||''} onChange={e=>setForm(f=>({...f,author_name:e.target.value}))} /></div>
            <div className="field"><label>Title / Location</label><input value={form.author_title||''} onChange={e=>setForm(f=>({...f,author_title:e.target.value}))} /></div>
          </div>
          <div className="field"><label>Visibility</label>
            <select value={form.visible ? 'true':'false'} onChange={e=>setForm(f=>({...f,visible:e.target.value==='true'}))}>
              <option value="true">Visible</option>
              <option value="false">Hidden</option>
            </select>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── PARTNERS PANEL ───────────────────────────────────────────
function PartnersPanel({ toast }) {
  const [items, setItems] = useState([])
  const [modal, setModal] = useState(null)
  const [form,  setForm]  = useState({})

  const load = useCallback(() => getPartners().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const openEdit = (p = {}) => { setForm({ visible:true, sort_order: items.length+1, ...p }); setModal('edit') }
  const save = async () => {
    const { error } = await savePartner(form)
    if (error) { toast('Save failed','error'); return }
    toast('Partner saved!'); setModal(null); load()
  }
  const remove = async (id) => {
    if (!confirm('Delete this partner?')) return
    await deletePartner(id); toast('Deleted'); load()
  }

  return (
    <>
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1rem'}}>
          <div><div className="card-title">Partners & Collaborators</div><div className="card-sub">Organisations listed in the partners section.</div></div>
          <button className="btn btn-primary btn-sm" onClick={() => openEdit()}>+ Add partner</button>
        </div>
        {items.map(p => (
          <div className="list-item" key={p.id}>
            <div className="list-icon">🤝</div>
            <div className="list-info">
              <div className="list-name">{p.name}</div>
              <div className="list-sub">{p.category}</div>
            </div>
            <div className="list-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => openEdit(p)}>Edit</button>
              <button className="btn btn-danger btn-sm" onClick={() => remove(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {modal === 'edit' && (
        <Modal title={form.id ? 'Edit partner' : 'Add partner'} onClose={() => setModal(null)}>
          <div className="field"><label>Organisation name</label><input value={form.name||''} onChange={e=>setForm(f=>({...f,name:e.target.value}))} /></div>
          <div className="two-col">
            <div className="field"><label>Category</label><input value={form.category||''} onChange={e=>setForm(f=>({...f,category:e.target.value}))} placeholder="e.g. UN Agency" /></div>
            <div className="field"><label>Website URL</label><input value={form.website_url||''} onChange={e=>setForm(f=>({...f,website_url:e.target.value}))} /></div>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:'1rem'}}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={save}>Save</button>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── GALLERY PANEL ────────────────────────────────────────────
function GalleryPanel({ toast }) {
  const [items,    setItems]    = useState([])
  const [uploading, setUploading] = useState(false)

  const load = useCallback(() => getGallery().then(r => setItems(r.data || [])), [])
  useEffect(() => { load() }, [load])

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files); if (!files.length) return
    setUploading(true)
    for (const file of files) {
      try {
        const url = await uploadImage(file, 'gallery')
        await saveGalleryItem({ url, alt_text: file.name, section:'general', sort_order: items.length + 1 })
      } catch { toast('Upload failed for ' + file.name, 'error') }
    }
    setUploading(false); toast('Photos uploaded!'); load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this photo?')) return
    await deleteGalleryItem(id); toast('Photo deleted'); load()
  }

  return (
    <div className="card">
      <div className="card-title">Photo Gallery</div>
      <div className="card-sub">Upload and manage photos used across the website.</div>
      <div className="upload-zone" onClick={() => document.getElementById('gallery-upload').click()} style={{marginBottom:'1.25rem'}}>
        <div style={{fontSize:'2rem'}}>{uploading ? '⏳' : '📷'}</div>
        <p>{uploading ? 'Uploading…' : 'Click to upload photos'}</p>
        <span>JPG or PNG · Multiple files supported · Max 5MB each</span>
      </div>
      <input id="gallery-upload" type="file" accept="image/*" multiple hidden onChange={handleUpload} />
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(140px,1fr))', gap:'0.75rem'}}>
        {items.map(img => (
          <div key={img.id} style={{position:'relative', borderRadius:6, overflow:'hidden', border:'1px solid #E5E7EB'}}>
            <img src={img.url} alt={img.alt_text} style={{width:'100%', height:120, objectFit:'cover', display:'block'}} />
            <button
              onClick={() => remove(img.id)}
              style={{position:'absolute',top:4,right:4,background:'rgba(220,38,38,0.85)',color:'#fff',border:'none',borderRadius:4,padding:'2px 6px',fontSize:'0.75rem',cursor:'pointer'}}
              aria-label="Delete photo"
            >✕</button>
          </div>
        ))}
        {items.length === 0 && (
          <div style={{gridColumn:'1/-1', padding:'2rem', textAlign:'center', color:'#9CA3AF', fontSize:'0.875rem'}}>
            No photos uploaded yet. Click above to add your first photos.
          </div>
        )}
      </div>
    </div>
  )
}

// ── CONTACT PANEL ────────────────────────────────────────────
function ContactPanel({ toast }) {
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => { getAllSettings().then(setForm) }, [])

  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const save = async () => {
    setSaving(true)
    const keys = ['contact_address','contact_email','contact_phone','contact_website','social_facebook','social_twitter','social_instagram','org_name','org_tagline']
    const subset = Object.fromEntries(keys.map(k => [k, form[k] || '']))
    const { error } = await saveSettings(subset)
    setSaving(false)
    error ? toast('Save failed','error') : toast('Contact info saved!')
  }

  const F = (label, key, type='text') => (
    <div className="field"><label>{label}</label><input type={type} value={form[key]||''} onChange={e=>set(key,e.target.value)} /></div>
  )

  return (
    <div className="card">
      <div className="card-title">Contact Information</div>
      <div className="card-sub">This appears in the contact section and site footer.</div>
      <div className="two-col">
        {F('Organisation name', 'org_name')}
        {F('Tagline', 'org_tagline')}
      </div>
      {F('Physical address', 'contact_address')}
      <div className="two-col">
        {F('Email address', 'contact_email', 'email')}
        {F('Phone number', 'contact_phone', 'tel')}
      </div>
      {F('Website', 'contact_website', 'url')}
      <div className="two-col">
        {F('Facebook handle', 'social_facebook')}
        {F('Twitter/X handle', 'social_twitter')}
      </div>
      {F('Instagram handle', 'social_instagram')}
      <button className="btn btn-primary" onClick={save} disabled={saving}>
        {saving ? 'Saving…' : 'Save contact info'}
      </button>
    </div>
  )
}

// ── MAIN DASHBOARD ───────────────────────────────────────────
export default function Dashboard({ session }) {
  const [active, setActive] = useState('overview')
  const { toasts, toast } = useToast()
  const [counts, setCounts] = useState({})

  useEffect(() => {
    Promise.all([getPrograms(), getTeam(), getNews(), getTestimonials(), getPartners(), getGallery()])
      .then(([pr, tm, nw, te, pa, ga]) => setCounts({
        programs: pr.data?.length, team: tm.data?.length, news: nw.data?.length,
        testimonials: te.data?.length, partners: pa.data?.length, gallery: ga.data?.length,
      }))
  }, [])

  const userEmail = session?.user?.email || 'Admin'

  const panels = {
    overview:     <OverviewPanel counts={counts} />,
    hero:         <HeroPanel toast={toast} />,
    stats:        <StatsPanel toast={toast} />,
    programs:     <ProgramsPanel toast={toast} />,
    team:         <TeamPanel toast={toast} />,
    news:         <NewsPanel toast={toast} />,
    testimonials: <TestimonialsPanel toast={toast} />,
    partners:     <PartnersPanel toast={toast} />,
    gallery:      <GalleryPanel toast={toast} />,
    contact:      <ContactPanel toast={toast} />,
  }

  const currentNav = NAV.find(n => n.id === active)

  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-mark">S</div>
          <div>
            <div className="sidebar-logo-name">SOCI Admin</div>
            <div className="sidebar-logo-sub">Content Manager</div>
          </div>
        </div>

        <div className="sidebar-section">Content</div>
        <nav className="sidebar-nav">
          {NAV.map(n => (
            <button
              key={n.id}
              className={`nav-item ${active === n.id ? 'active' : ''}`}
              onClick={() => setActive(n.id)}
            >
              <span className="nav-item-icon" aria-hidden="true">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="sidebar-avatar">{userEmail.charAt(0).toUpperCase()}</div>
            <div>
              <div className="sidebar-user-name">{userEmail.split('@')[0]}</div>
              <div className="sidebar-user-role">Administrator</div>
            </div>
          </div>
          <button className="btn-signout" onClick={() => signOut()}>Sign out</button>
        </div>
      </aside>

      <div className="main-content">
        <div className="topbar">
          <div>
            <div className="topbar-title">{currentNav?.label}</div>
            <div className="topbar-sub">Seeds for Change Initiative · Freetown, Sierra Leone</div>
          </div>
          <div className="topbar-right">
            <a href={PUBLIC_SITE_URL} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
              View website →
            </a>
          </div>
        </div>
        <div className="page-body">
          {panels[active]}
        </div>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  )
}
