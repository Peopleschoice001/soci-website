import { useEffect, useState, useRef } from 'react'
import Navbar from '../components/Navbar.jsx'
import {
  getAllSettings, getImpactStats, getPrograms,
  getTeamMembers, getPublishedNews, getTestimonials, getPartners
} from '../lib/supabase.js'

// ── WhatsApp links ────────────────────────────────────────────
const WA_DONATE    = 'https://wa.me/23276658882?text=Hello%20SOCI%2C%20I%20want%20to%20make%20a%20donation.'
const WA_INVOLVED  = 'https://wa.me/23276658882?text=Hello%20SOCI%2C%20I%20want%20to%20get%20involved%20with%20your%20organization.'
const WA_PARTNER   = 'https://wa.me/23276658882?text=Hello%20SOCI%2C%20I%20want%20to%20partner%20with%20your%20organization.'

// ── Social media ──────────────────────────────────────────────
const FACEBOOK_URL  = 'https://www.facebook.com/share/19GDofuKcD/'
const INSTAGRAM_URL = 'https://www.instagram.com/soci73079?igsh=MWd0cmZ3dmVqMjd4OA=='

// ── Reveal on scroll hook ─────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  })
}

// ── Animated counter ──────────────────────────────────────────
function Counter({ end, suffix = '+', duration = 1800 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const start = Date.now()
        const tick = () => {
          const progress = Math.min((Date.now() - start) / duration, 1)
          const ease = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(ease * end))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (el) io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return <span ref={ref} className="impact-number">{count.toLocaleString()}{suffix}</span>
}

// ── Seed particles ────────────────────────────────────────────
function Seeds() {
  const seeds = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left:  `${Math.random() * 90 + 5}%`,
    top:   `${Math.random() * 60 + 20}%`,
    delay: `${Math.random() * 6}s`,
    size:  `${4 + Math.random() * 5}px`,
  }))
  return (
    <div className="hero-seeds" aria-hidden="true">
      {seeds.map(s => (
        <div key={s.id} className="seed" style={{
          left: s.left, top: s.top,
          width: s.size, height: s.size,
          animationDelay: s.delay,
          animationDuration: `${6 + Math.random() * 4}s`
        }} />
      ))}
    </div>
  )
}

// ── Program icons map ─────────────────────────────────────────
const PROGRAM_ICONS = {
  scale:          '⚖️',
  'shield-heart': '🛡️',
  briefcase:      '💼',
  book:           '📚',
  landmark:       '🏛️',
  users:          '👥',
  'chart-bar':    '📊',
}

// ── Helper to resolve WhatsApp link by CTA text ───────────────
function resolveCtaHref(cta) {
  const text = (cta || '').toLowerCase()
  if (text.includes('partner')) return WA_PARTNER
  if (
    text.includes('donat') || text.includes('give') ||
    text.includes('support') || text.includes('fund')
  ) return WA_DONATE
  // volunteer / membership / get involved
  return WA_INVOLVED
}

export default function Home() {
  const [settings,  setSettings]  = useState({})
  const [stats,     setStats]     = useState([])
  const [programs,  setPrograms]  = useState([])
  const [team,      setTeam]      = useState([])
  const [news,      setNews]      = useState([])
  const [testi,     setTesti]     = useState([])
  const [partners,  setPartners]  = useState([])
  const [loading,   setLoading]   = useState(true)
  const [newsletter, setNewsletter] = useState('')
  const [contactForm, setContactForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [submitted, setSubmitted] = useState('')

  useEffect(() => {
    Promise.all([
      getAllSettings(), getImpactStats(), getPrograms(),
      getTeamMembers(), getPublishedNews(3), getTestimonials(), getPartners()
    ]).then(([s, st, pr, tm, nw, te, pa]) => {
      setSettings(s); setStats(st); setPrograms(pr)
      setTeam(tm); setNews(nw); setTesti(te); setPartners(pa)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  useReveal()

  const s = settings
  const headline = s.hero_headline || 'Justice Grows Where Seeds Are Planted.'
  const subline  = s.hero_subline  || 'Advancing the rights, dignity, and empowerment of women and girls across Sierra Leone.'

  const handleContact = (e) => {
    e.preventDefault()
    setSubmitted('Thank you! We will be in touch soon.')
    setContactForm({ name:'', email:'', subject:'', message:'' })
  }

  const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' }) : ''

  return (
    <>
      <Navbar />

      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="hero" id="home" aria-label="Hero">
        {s.hero_image_url && <img src={s.hero_image_url} alt="" className="hero-bg" aria-hidden="true" />}
        <div className="hero-overlay" aria-hidden="true" />
        <Seeds />
        <div className="hero-content">
          <div className="hero-eyebrow">
            🌱 Seeds for Change Initiative · Freetown, Sierra Leone
          </div>
          <h1 className="hero-headline">
            {headline.includes('Seeds') ? (
              <>Justice Grows Where <em>Seeds</em> Are Planted.</>
            ) : headline}
          </h1>
          <p className="hero-sub">{subline}</p>
          <div className="hero-actions">
            <a
              href={WA_DONATE}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.hero_cta_primary || 'Support Our Mission'} →
            </a>
            <a href="#about" className="btn btn-outline">
              {s.hero_cta_secondary || 'Learn Our Story'}
            </a>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <div className="hero-scroll-line" />
          scroll
        </div>
      </section>

      {/* ── IMPACT BAND ───────────────────────────────────────── */}
      <section className="impact-band" id="impact" aria-label="Our impact in numbers">
        <div className="container">
          <div className="impact-grid">
            {stats.length > 0 ? stats.map(st => (
              <div className="impact-item" key={st.id}>
                <Counter end={st.value} suffix={st.suffix} />
                <div className="impact-label">{st.label}</div>
              </div>
            )) : (
              [
                { label:'Women & Girls Supported', value:2000, suffix:'+' },
                { label:'Communities Reached',     value:15,   suffix:'+' },
                { label:'Legal Cases Handled',     value:500,  suffix:'+' },
                { label:'Program Areas',           value:8,    suffix:''  },
              ].map((st, i) => (
                <div className="impact-item" key={i}>
                  <Counter end={st.value} suffix={st.suffix} />
                  <div className="impact-label">{st.label}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────── */}
      <section className="section-pad" id="about" aria-label="About SOCI">
        <div className="container">
          <div className="about-grid">
            <div className="reveal">
              <div className="about-image-wrap">
                <div className="about-image-placeholder" aria-hidden="true">🌱</div>
                <div className="about-badge">
                  <span className="about-badge-num">5+</span>
                  <span className="about-badge-lbl">Years of Impact</span>
                </div>
              </div>
            </div>
            <div className="reveal" style={{animationDelay:'0.1s'}}>
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-title">A Movement Rooted in Justice</h2>
              <p className="section-body" style={{marginBottom:'1.5rem'}}>
                Seeds for Change Initiative (SOCI) is a pioneering non-governmental organisation dedicated to the
                holistic advancement of women and girls in Sierra Leone. Founded by a visionary young female
                feminist — a practicing lawyer and committed civil rights activist — SOCI operates at the intersection
                of legal advocacy, community empowerment, education, and policy reform.
              </p>
              <p className="section-body" style={{marginBottom:'2rem'}}>
                We believe that justice, like a seed, must be carefully planted, tended, and given the conditions to
                grow. Our work creates those conditions — in courtrooms, communities, classrooms, and parliament.
              </p>

              <div className="values-grid">
                {[
                  { icon:'⚖️', name:'Gender Justice',    desc:'Eradicating all forms of gender-based discrimination' },
                  { icon:'💪', name:'Empowerment',       desc:'Enabling women to claim their rights and participate' },
                  { icon:'🤝', name:'Collaboration',     desc:'Building strategic partnerships to maximise impact' },
                  { icon:'🔍', name:'Integrity',         desc:'Operating transparently and ethically at all times' },
                  { icon:'🌍', name:'Inclusivity',       desc:'Prioritising the most marginalised women and girls' },
                  { icon:'💡', name:'Innovation',        desc:'Creative approaches to overcome barriers to equality' },
                ].map(v => (
                  <div className="value-card" key={v.name}>
                    <div className="value-icon">{v.icon}</div>
                    <div className="value-name">{v.name}</div>
                    <div className="value-desc">{v.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ──────────────────────────────────────────── */}
      <section className="section-pad programs-section" id="programs" aria-label="Our programs">
        <div className="container">
          <div className="reveal" style={{textAlign:'center', maxWidth:600, margin:'0 auto 0'}}>
            <span className="eyebrow">Our Work</span>
            <h2 className="section-title">Comprehensive Program Areas</h2>
            <p className="section-body" style={{margin:'0 auto'}}>
              Seven interconnected programs that address the full spectrum of challenges facing women and girls in Sierra Leone.
            </p>
          </div>
          <div className="programs-grid">
            {(programs.length > 0 ? programs : [
              { id:1, title:'Legal Advocacy & Access to Justice', icon:'scale', description:'We provide free, confidential legal aid and counseling to survivors of gender-based violence, discrimination, and human rights abuses — including representation, mediation, and legal literacy workshops.' },
              { id:2, title:'GBV Prevention & Response', icon:'shield-heart', description:'Through community sensitization, survivor support groups, and partnerships with health services, we prevent gender-based violence and provide holistic care including psychosocial counseling.' },
              { id:3, title:'Economic Empowerment & Livelihoods', icon:'briefcase', description:'We offer skills training in trades, agriculture, digital literacy, and small business management, alongside microcredit and savings groups so women can start and grow their enterprises.' },
              { id:4, title:'Education & Awareness Raising', icon:'book', description:"Educational programs for schools, families, and community leaders to promote girls' education, challenge gender stereotypes, and build broad-based support for women's rights." },
              { id:5, title:'Policy & Legislative Advocacy', icon:'landmark', description:'We engage in policy dialogues and parliamentary hearings to influence gender-sensitive legislation and monitor compliance with CEDAW and international agreements.' },
              { id:6, title:'Leadership Development', icon:'users', description:'We empower women and girls as community leaders through training in public speaking, advocacy, and civic engagement, and connect them with experienced activist mentors.' },
              { id:7, title:'Research, Monitoring & Evaluation', icon:'chart-bar', description:'We conduct rigorous research to document the status of women and girls, identify emerging issues, and assess program impact — informing evidence-based advocacy.' },
            ]).map((p, i) => (
              <div className="program-card reveal" key={p.id} style={{transitionDelay:`${i * 0.07}s`}}>
                <div className="program-icon" aria-hidden="true">
                  {PROGRAM_ICONS[p.icon] || '🌱'}
                </div>
                <h3 className="program-title">{p.title}</h3>
                <p className="program-desc">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOUNDER ───────────────────────────────────────────── */}
      <section className="founder-section" id="team" aria-label="Our founder">
        <div className="container">
          {team.length > 0 && team.slice(0,1).map(member => (
            <div className="founder-grid" key={member.id}>
              <div className="reveal">
                {member.photo_url
                  ? <img src={member.photo_url} alt={member.name} className="founder-photo" />
                  : <div className="founder-photo-placeholder" aria-hidden="true">👩‍⚖️</div>
                }
              </div>
              <div className="reveal" style={{animationDelay:'0.1s'}}>
                <div className="founder-tags">
                  <span className="founder-tag">Lawyer</span>
                  <span className="founder-tag">Feminist</span>
                  <span className="founder-tag">Civil Rights Activist</span>
                  <span className="founder-tag">Founder</span>
                </div>
                <span className="eyebrow">Our Founder</span>
                <h2 className="founder-name">{member.name}</h2>
                <div className="founder-role">{member.role}</div>
                <p className="founder-bio">{member.bio}</p>
              </div>
            </div>
          ))}
          {team.length === 0 && (
            <div className="founder-grid">
              <div className="reveal">
                <div className="founder-photo-placeholder" aria-hidden="true">👩‍⚖️</div>
              </div>
              <div className="reveal" style={{animationDelay:'0.1s'}}>
                <div className="founder-tags">
                  <span className="founder-tag">Lawyer</span>
                  <span className="founder-tag">Feminist</span>
                  <span className="founder-tag">Civil Rights Activist</span>
                </div>
                <span className="eyebrow">Our Founder</span>
                <h2 className="founder-name">Fatmata Wurie Bah Esq.</h2>
                <div className="founder-role">Founder &amp; Executive Director</div>
                <p className="founder-bio">
                  A practicing lawyer and committed civil rights activist, Madam Fatmata founded SOCI with a
                  powerful vision: a Sierra Leone where every woman and girl lives free from oppression, empowered
                  to lead and contribute fully to society. Her work spans the courtroom, the community, and the
                  corridors of power — always in service of gender justice.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────── */}
      <section className="section-pad testi-section" id="stories" aria-label="Stories from the field">
        <div className="container">
          <div className="reveal" style={{textAlign:'center', maxWidth:560, margin:'0 auto'}}>
            <span className="eyebrow">Voices of Change</span>
            <h2 className="section-title">Stories from the Field</h2>
          </div>
          <div className="testi-grid">
            {(testi.length > 0 ? testi : [
              { id:1, quote:"SOCI gave me my voice back. For the first time, I knew my rights — and exactly how to use them.", author_name:"Aminata K.", author_title:"Beneficiary, Freetown" },
              { id:2, quote:"This organisation is changing what it means to be a woman in Sierra Leone. The work they do in our community is irreplaceable.", author_name:"Chief Mariama Bangura", author_title:"Community Leader, Bo District" },
              { id:3, quote:"The legal support I received from SOCI helped me protect my children and rebuild my life. I owe them everything.", author_name:"Fatou D.", author_title:"Survivor, Kenema" },
            ]).map((t, i) => (
              <div className="testi-card reveal" key={t.id} style={{transitionDelay:`${i*0.1}s`}}>
                <div className="testi-quote-mark" aria-hidden="true">"</div>
                <p className="testi-text">"{t.quote}"</p>
                <div className="testi-author">
                  <div className="testi-avatar" aria-hidden="true">
                    {t.photo_url
                      ? <img src={t.photo_url} alt={t.author_name} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:'50%'}} />
                      : t.author_name.charAt(0)
                    }
                  </div>
                  <div>
                    <div className="testi-name">{t.author_name}</div>
                    <div className="testi-title">{t.author_title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS ──────────────────────────────────────────────── */}
      <section className="section-pad news-section" id="news" aria-label="Latest news">
        <div className="container">
          <div className="reveal" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:'1rem', marginBottom:'0'}}>
            <div>
              <span className="eyebrow">Latest Updates</span>
              <h2 className="section-title" style={{marginBottom:0}}>News &amp; Stories</h2>
            </div>
            <a href="#news" className="btn-outline-green btn" style={{fontSize:'0.875rem'}}>View all articles →</a>
          </div>
          <div className="news-grid">
            {(news.length > 0 ? news : [
              { id:1, title:"SOCI Marks International Women's Day with Free Legal Clinics in Freetown", category:"Legal Advocacy", published_at: new Date().toISOString(), excerpt:"Hundreds of women accessed free legal consultations and rights education sessions across three community centres in Freetown." },
              { id:2, title:"New Vocational Training Cohort Empowers 80 Women in the Western Area", category:"Economic Empowerment", published_at: new Date().toISOString(), excerpt:"80 women from Freetown and surrounding districts have completed SOCI's intensive vocational training programme." },
              { id:3, title:"SOCI Calls on Government to Strengthen GBV Laws Ahead of Parliamentary Session", category:"Policy Advocacy", published_at: new Date().toISOString(), excerpt:"In a formal submission to parliament, SOCI outlined five critical amendments needed to strengthen GBV legislation." },
            ]).map((article, i) => (
              <div className="news-card reveal" key={article.id} style={{transitionDelay:`${i*0.1}s`}}>
                <div className="news-card-img" aria-hidden="true">📰</div>
                <div className="news-card-body">
                  <span className="news-category">{article.category}</span>
                  <div className="news-date">{formatDate(article.published_at)}</div>
                  <h3 className="news-title">{article.title}</h3>
                  <p className="news-excerpt">{article.excerpt}</p>
                  <a href={`#news`} className="news-link">Read more →</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ──────────────────────────────────────────── */}
      <section className="section-pad partners-section" id="partners" aria-label="Our partners">
        <div className="container">
          <div className="reveal" style={{textAlign:'center', maxWidth:560, margin:'0 auto 0'}}>
            <span className="eyebrow">Partners &amp; Collaborations</span>
            <h2 className="section-title">Stronger Together</h2>
            <p className="section-body" style={{margin:'0 auto 0'}}>
              We work alongside government, civil society, and international bodies to amplify our impact.
            </p>
          </div>
          <div className="partners-grid reveal">
            {(partners.length > 0 ? partners : [
              { id:1, name:"Ministry of Social Welfare, Gender & Children's Affairs" },
              { id:2, name:'UN Women Sierra Leone' },
              { id:3, name:'UNICEF Sierra Leone' },
              { id:4, name:'Sierra Leone Bar Association' },
              { id:5, name:'ActionAid Sierra Leone' },
              { id:6, name:'International Donor Agencies' },
            ]).map(p => (
              <div className="partner-chip" key={p.id}>
                {p.logo_url
                  ? <img src={p.logo_url} alt={p.name} style={{height:'28px',maxWidth:'120px',objectFit:'contain'}} />
                  : p.name
                }
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GET INVOLVED ──────────────────────────────────────── */}
      <section className="section-pad involved-section" id="involved" aria-label="Get involved">
        <div className="container">
          <div className="reveal" style={{textAlign:'center', maxWidth:560, margin:'0 auto 0'}}>
            <span className="eyebrow" style={{color:'rgba(212,160,23,0.85)'}}>Join the Movement</span>
            <h2 className="section-title" style={{color:'#fff'}}>Get Involved</h2>
            <p className="section-body" style={{color:'rgba(255,255,255,0.75)', margin:'0 auto 0'}}>
              There are many ways to stand with SOCI and support the advancement of women and girls in Sierra Leone.
            </p>
          </div>
          <div className="involved-grid">
            {[
              { icon:'🤝', title:'Volunteer', desc:'Give your time and skills to support our programs on the ground in communities across Sierra Leone.', cta:'Join as Volunteer', href: WA_INVOLVED },
              { icon:'👥', title:'Become a Member', desc:'Formally join SOCI as an Ordinary or Associate Member and participate in shaping our organisation.', cta:'Apply for Membership', href: WA_INVOLVED },
              { icon:'💛', title:'Donate', desc:'Your financial contribution directly funds legal aid, training programs, and community outreach for women and girls.', cta:'Make a Donation', href: WA_DONATE },
              { icon:'🌐', title:'Partner with SOCI', desc:"Are you an NGO, government agency, or business? Let's explore how we can collaborate for greater impact.", cta:'Start a Partnership', href: WA_PARTNER },
            ].map((item, i) => (
              <div className="involved-card reveal" key={item.title} style={{transitionDelay:`${i*0.1}s`}}>
                <div className="involved-icon" aria-hidden="true">{item.icon}</div>
                <h3 className="involved-title">{item.title}</h3>
                <p className="involved-desc">{item.desc}</p>
                <a
                  href={item.href}
                  className="btn-gold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ────────────────────────────────────────── */}
      <section className="newsletter-band" aria-label="Newsletter signup">
        <div className="container">
          <h2>Stay Connected to the Movement</h2>
          <p>Receive updates on our work, events, and impact straight to your inbox.</p>
          <form className="newsletter-form" onSubmit={e => { e.preventDefault(); setNewsletter(''); alert('Thank you for subscribing!') }}>
            <input
              type="email" placeholder="Your email address"
              value={newsletter} onChange={e => setNewsletter(e.target.value)}
              required aria-label="Email address"
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────────────── */}
      <section className="section-pad contact-section" id="contact" aria-label="Contact us">
        <div className="container">
          <div className="reveal" style={{marginBottom:'3rem'}}>
            <span className="eyebrow">Get in Touch</span>
            <h2 className="section-title">Contact SOCI</h2>
          </div>
          <div className="contact-grid">
            <div className="reveal">
              <h3>Our Information</h3>
              {[
                { icon:'📍', label:'Address', value: s.contact_address || 'Freetown, Sierra Leone' },
                { icon:'✉️', label:'Email',   value: s.contact_email   || 'contact@seedsforchange.org.sl' },
                { icon:'📞', label:'Phone',   value: s.contact_phone   || '+232 76 658 882' },
                { icon:'🌐', label:'Website', value: s.contact_website || 'www.seedsforchange.org.sl' },
              ].map(item => (
                <div className="contact-item" key={item.label}>
                  <div className="contact-item-icon" aria-hidden="true">{item.icon}</div>
                  <div>
                    <div className="contact-item-label">{item.label}</div>
                    <div className="contact-item-value">{item.value}</div>
                  </div>
                </div>
              ))}

              {/* WhatsApp direct contact */}
              <div className="contact-item">
                <div className="contact-item-icon" aria-hidden="true">💬</div>
                <div>
                  <div className="contact-item-label">WhatsApp</div>
                  <a
                    href="https://wa.me/23276658882"
                    className="contact-item-value"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{color:'var(--green)', fontWeight:500}}
                  >
                    +232 76 658882 — Chat with us
                  </a>
                </div>
              </div>

              <div style={{marginTop:'2rem'}}>
                <div style={{fontWeight:600, color:'var(--green)', marginBottom:'0.75rem', fontSize:'0.95rem'}}>Follow Us</div>
                <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
                  <a
                    href={FACEBOOK_URL}
                    className="btn btn-outline-green social-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow SOCI on Facebook"
                    style={{padding:'0.5rem 1rem', fontSize:'0.85rem', borderRadius:'6px'}}
                  >
                    📘 Facebook
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    className="btn btn-outline-green social-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow SOCI on Instagram"
                    style={{padding:'0.5rem 1rem', fontSize:'0.85rem', borderRadius:'6px'}}
                  >
                    📷 Instagram
                  </a>
                  <a
                    href={WA_INVOLVED}
                    className="btn btn-outline-green social-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Message SOCI on WhatsApp"
                    style={{padding:'0.5rem 1rem', fontSize:'0.85rem', borderRadius:'6px'}}
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="reveal contact-form" style={{animationDelay:'0.1s'}}>
              {submitted ? (
                <div style={{textAlign:'center', padding:'3rem', background:'var(--cream)', borderRadius:'var(--radius)', border:'1px solid var(--gray-l)'}}>
                  <div style={{fontSize:'2.5rem', marginBottom:'1rem'}}>✅</div>
                  <h3 style={{color:'var(--green)', marginBottom:'0.5rem'}}>Message sent!</h3>
                  <p style={{color:'var(--gray)'}}>{submitted}</p>
                </div>
              ) : (
                <form onSubmit={handleContact}>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 1rem'}}>
                    <input
                      type="text" placeholder="Your full name" required
                      value={contactForm.name} onChange={e => setContactForm(f=>({...f,name:e.target.value}))}
                      aria-label="Full name"
                    />
                    <input
                      type="email" placeholder="Email address" required
                      value={contactForm.email} onChange={e => setContactForm(f=>({...f,email:e.target.value}))}
                      aria-label="Email address"
                    />
                  </div>
                  <input
                    type="text" placeholder="Subject"
                    value={contactForm.subject} onChange={e => setContactForm(f=>({...f,subject:e.target.value}))}
                    aria-label="Subject"
                  />
                  <textarea
                    placeholder="Your message..."
                    value={contactForm.message} onChange={e => setContactForm(f=>({...f,message:e.target.value}))}
                    required aria-label="Message"
                  />
                  <button type="submit">Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────────── */}
      <footer className="footer" aria-label="Site footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand-name">Seeds for Change Initiative</div>
              <div className="footer-tagline">Planting Seeds of Justice. Growing a Nation of Equals.</div>
              <p className="footer-about">
                A non-governmental organisation advancing the rights, dignity, and empowerment of women and girls
                in Sierra Leone through legal advocacy, community empowerment, education, and policy reform.
              </p>
              <div className="footer-socials" aria-label="Social media links">
                <a
                  href={FACEBOOK_URL}
                  className="social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SOCI on Facebook"
                  title="Facebook"
                >f</a>
                <a
                  href={INSTAGRAM_URL}
                  className="social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SOCI on Instagram"
                  title="Instagram"
                >ig</a>
                <a
                  href="https://wa.me/23276658882"
                  className="social-icon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SOCI on WhatsApp"
                  title="WhatsApp"
                >wa</a>
              </div>
            </div>
            <div>
              <div className="footer-heading">Quick Links</div>
              <ul className="footer-links">
                {[['About','#about'],['Our Work','#programs'],['Impact','#impact'],['News','#news'],['Get Involved','#involved'],['Contact','#contact']].map(([l,h]) => (
                  <li key={l}><a href={h}>{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="footer-heading">Programs</div>
              <ul className="footer-links">
                {['Legal Advocacy','GBV Prevention','Economic Empowerment','Education','Policy Advocacy','Leadership Development'].map(p => (
                  <li key={p}><a href="#programs">{p}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <div className="footer-heading">Take Action</div>
              <ul className="footer-links">
                <li><a href={WA_DONATE} target="_blank" rel="noopener noreferrer">Donate Now</a></li>
                <li><a href={WA_INVOLVED} target="_blank" rel="noopener noreferrer">Volunteer</a></li>
                <li><a href={WA_INVOLVED} target="_blank" rel="noopener noreferrer">Become a Member</a></li>
                <li><a href={WA_PARTNER} target="_blank" rel="noopener noreferrer">Partner with SOCI</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Seeds for Change Initiative. Registered NGO, Sierra Leone.</span>
            <span>contact@seedsforchange.org.sl · +232 76 658 882</span>
          </div>
        </div>
      </footer>
    </>
  )
}
