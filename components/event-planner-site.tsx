'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, Menu, MessageCircle, X } from 'lucide-react'

type Locale = 'en' | 'pt' | 'es'
type PortfolioItem = {
  slug: string
  title: string
  titlePt?: string
  titleEs?: string
  description: string
  descriptionPt?: string
  descriptionEs?: string
  image: string
  category: string
}

const copy = {
  en: {
    nav: ['Experience', 'Services', 'Our work', 'Contact'],
    eyebrow: 'EVENT PLANNER & COORDINATION · MASSACHUSETTS, USA',
    title: 'A day that feels', titleAccent: 'like your story.',
    intro: 'Thoughtful planning, heartfelt details, and a celebration you can be fully present for.',
    quote: 'Plan your celebration', explore: 'Discover our approach', film: 'A little glimpse of the magic',
    overline: 'FOR MOMENTS THAT MATTER', sectionTitle: 'Beautifully planned.\nEntirely yours.',
    sectionBody: 'From the first conversation to the last dance, we bring calm, care, and a clear plan to every detail. You enjoy the moment. We take care of what makes it happen.',
    servicesLabel: 'HOW WE CAN HELP', servicesTitle: 'Your day, thoughtfully taken care of.',
    services: [
      ['Full wedding planning', 'A trusted partner from the first idea to the final send-off. We coordinate vendors, timelines, design, and all the details in between.'],
      ['Event coordination', 'Already planned your celebration? We step in, organize the moving pieces, and make sure everything flows beautifully on the day.'],
      ['Celebrations & gatherings', 'Engagements, showers, anniversaries, and meaningful gatherings—planned with the same personal care as your wedding.'],
    ],
    galleryLabel: 'A FEW MOMENTS WE LOVE', galleryTitle: 'Gathered with love.',
    filters: [['all', 'All moments'], ['weddings', 'Weddings'], ['coordination', 'Coordination'], ['celebrations', 'Celebrations']],
    galleryEmpty: 'More beautiful moments are on their way.',
    ctaTitle: 'Let’s make it feel like you.', ctaBody: 'Tell us what you’re dreaming of. We’d love to hear every detail.', cta: 'Get a complimentary quote',
    location: 'Proudly planning celebrations across Massachusetts and beyond.', footer: 'Thoughtfully planned. Beautifully remembered.',
  },
  pt: {
    nav: ['Experiência', 'Serviços', 'Portfólio', 'Contato'],
    eyebrow: 'PLANEJAMENTO & COORDENAÇÃO DE EVENTOS · MASSACHUSETTS, EUA',
    title: 'Um dia com a', titleAccent: 'cara da sua história.',
    intro: 'Planejamento cuidadoso, detalhes cheios de afeto e uma celebração para você viver por inteiro.',
    quote: 'Planeje sua celebração', explore: 'Conheça nosso jeito', film: 'Um pedacinho da magia',
    overline: 'PARA MOMENTOS QUE IMPORTAM', sectionTitle: 'Tudo pensado com carinho.\nTudo com a sua essência.',
    sectionBody: 'Da primeira conversa à última dança, cuidamos de cada detalhe com tranquilidade, carinho e organização. Você aproveita o momento. Nós cuidamos de tudo para ele acontecer.',
    servicesLabel: 'COMO PODEMOS AJUDAR', servicesTitle: 'Seu grande dia, cuidado em cada detalhe.',
    services: [
      ['Assessoria completa de casamento', 'Uma parceira de confiança da primeira ideia até a despedida. Coordenamos fornecedores, cronograma, decoração e cada detalhe do caminho.'],
      ['Coordenação do evento', 'Já planejou sua celebração? Assumimos a organização dos detalhes e garantimos que tudo aconteça com leveza no grande dia.'],
      ['Celebrações e encontros', 'Noivados, chás, aniversários e encontros especiais — planejados com o mesmo carinho e atenção do seu casamento.'],
    ],
    galleryLabel: 'ALGUNS MOMENTOS QUE AMAMOS', galleryTitle: 'Feitos para celebrar.',
    filters: [['all', 'Todos'], ['weddings', 'Casamentos'], ['coordination', 'Coordenação'], ['celebrations', 'Celebrações']],
    galleryEmpty: 'Em breve, mais momentos especiais por aqui.',
    ctaTitle: 'Vamos criar algo com a sua cara?', ctaBody: 'Conte pra gente o que você está imaginando. Vamos adorar saber cada detalhe.', cta: 'Peça um orçamento gratuito',
    location: 'Criando celebrações em Massachusetts e além.', footer: 'Planejado com carinho. Lembrado para sempre.',
  },
  es: {
    nav: ['Experiencia', 'Servicios', 'Galería', 'Contacto'],
    eyebrow: 'PLANIFICACIÓN Y COORDINACIÓN DE EVENTOS · MASSACHUSETTS, EE. UU.',
    title: 'Un día que cuenta', titleAccent: 'tu propia historia.',
    intro: 'Planificación cuidada, detalles llenos de cariño y una celebración que podrás disfrutar de verdad.',
    quote: 'Planifica tu celebración', explore: 'Descubre nuestra forma', film: 'Un pequeño vistazo a la magia',
    overline: 'PARA MOMENTOS QUE IMPORTAN', sectionTitle: 'Planeado con cariño.\nHecho a tu manera.',
    sectionBody: 'Desde la primera conversación hasta el último baile, cuidamos cada detalle con calma, dedicación y organización. Tú disfrutas el momento. Nosotras hacemos que suceda.',
    servicesLabel: 'CÓMO PODEMOS AYUDAR', servicesTitle: 'Tu día, cuidado con todo detalle.',
    services: [
      ['Planificación integral de bodas', 'Una aliada de confianza desde la primera idea hasta el final. Coordinamos proveedores, horarios, diseño y cada detalle del camino.'],
      ['Coordinación del evento', '¿Ya planeaste tu celebración? Organizamos cada detalle y nos aseguramos de que todo fluya con armonía ese día.'],
      ['Celebraciones y encuentros', 'Compromisos, despedidas, aniversarios y encuentros especiales, planeados con el mismo cariño que tu boda.'],
    ],
    galleryLabel: 'ALGUNOS MOMENTOS QUE NOS ENCANTAN', galleryTitle: 'Momentos para celebrar.',
    filters: [['all', 'Todos'], ['weddings', 'Bodas'], ['coordination', 'Coordinación'], ['celebrations', 'Celebraciones']],
    galleryEmpty: 'Muy pronto compartiremos más momentos especiales.',
    ctaTitle: 'Hagamos algo que hable de ti.', ctaBody: 'Cuéntanos qué estás imaginando. Nos encantará conocer cada detalle.', cta: 'Solicita tu presupuesto gratis',
    location: 'Creamos celebraciones en Massachusetts y más allá.', footer: 'Planeado con cariño. Recordado para siempre.',
  },
} as const

const heroVideo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SnapInsta.to_AQM1y2b-DLaxyziEo0stOXFRJ11XK3s88NSplK4cOP3Vhd9D8zj7hA3ej6UW5N3FPoO1WyakHTe4wsnmdvTxm6PA7FHrKmsBarJYp68-LzhCcbV24wzjXsKOMTzmJ2I5Dw6MEr.mp4'
const WHATSAPP_NUMBER = '19786419365'
const whatsappUrl = (locale: Locale) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(({ en: 'Hi! I would love to get a quote for my event.', pt: 'Olá! Gostaria de pedir um orçamento para o meu evento.', es: '¡Hola! Me gustaría pedir un presupuesto para mi evento.' })[locale])}`
const serviceQuoteMessages: Record<Locale, readonly string[]> = {
  en: [
    'Hi! I would love to get a quote for full wedding planning.',
    'Hi! I would love to get a quote for event coordination.',
    'Hi! I would love to get a quote for a celebration or special gathering.',
  ],
  pt: [
    'Olá! Gostaria de fazer um orçamento para assessoria completa de casamento.',
    'Olá! Gostaria de fazer um orçamento para coordenação do meu evento.',
    'Olá! Gostaria de fazer um orçamento para uma celebração ou encontro especial.',
  ],
  es: [
    '¡Hola! Me gustaría solicitar un presupuesto para la planificación integral de mi boda.',
    '¡Hola! Me gustaría solicitar un presupuesto para la coordinación de mi evento.',
    '¡Hola! Me gustaría solicitar un presupuesto para una celebración o encuentro especial.',
  ],
}
const serviceWhatsappUrl = (locale: Locale, serviceIndex: number) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(serviceQuoteMessages[locale][serviceIndex])}`

function revealWords(text: string) {
  const words = text.split(/\s+/)
  return words.map((word, index) => (
    <span className="reveal-word" key={`${word}-${index}`} style={{ transitionDelay: `${index * 55}ms` }}>
      {word}{index < words.length - 1 ? ' ' : ''}
    </span>
  ))
}

export function EventPlannerSite({ portfolio }: { portfolio: PortfolioItem[] }) {
  const [locale, setLocale] = useState<Locale>('en')
  const [filter, setFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const t = copy[locale]

  useEffect(() => {
    const browser = navigator.languages?.[0] ?? navigator.language
    const detected: Locale = browser.toLowerCase().startsWith('pt') ? 'pt' : browser.toLowerCase().startsWith('es') ? 'es' : 'en'
    setLocale(detected)
    document.documentElement.lang = detected
  }, [])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observed = new WeakSet<HTMLElement>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    const observeReveals = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
        if (!element.classList.contains('is-visible') && !observed.has(element)) {
          observed.add(element)
          observer.observe(element)
        }
      })
    }

    observeReveals()
    const gallery = document.querySelector('#portfolio')
    const mutations = gallery ? new MutationObserver(observeReveals) : null
    if (gallery && mutations) mutations.observe(gallery, { childList: true, subtree: true })

    return () => {
      mutations?.disconnect()
      observer.disconnect()
    }
  }, [])

  function changeLocale(next: Locale) {
    setLocale(next)
    document.documentElement.lang = next
  }

  const visibleItems = filter === 'all' ? portfolio : portfolio.filter((item) => item.category === filter)

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="LF Event Planner, início">
          <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FWLkjv5kXjC8FPgxMixdKzwVCdTpYB.png" alt="LF Event Planner" width={150} height={150} priority unoptimized />
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegação principal">
          {t.nav.map((item, index) => <a key={item} href={['#experience', '#services', '#portfolio', '#contact'][index]} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <div className="language-picker" role="group" aria-label="Selecionar idioma">
            {([['pt', 'PT'], ['es', 'ES'], ['en', 'EN']] as const).map(([code, label]) => (
              <button key={code} type="button" aria-pressed={locale === code} className={locale === code ? 'language-option active' : 'language-option'} onClick={() => changeLocale(code)}>{label}</button>
            ))}
          </div>
          <a className="header-cta" href={whatsappUrl(locale)} target="_blank" rel="noreferrer">{t.quote}<ArrowRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="eyebrow" data-reveal><span />{t.eyebrow}</p>
          <h1 className="font-serif text-balance" data-reveal aria-label={`${t.title} ${t.titleAccent}`}><span aria-hidden="true">{revealWords(t.title)}</span><br /><em aria-hidden="true">{revealWords(t.titleAccent)}</em></h1>
          <p className="hero-intro" data-reveal>{t.intro}</p>
          <a className="button-primary" href={whatsappUrl(locale)} target="_blank" rel="noreferrer">{t.quote}<ArrowRight size={17} /></a>
          <a href="#experience" className="scroll-link"><span>{t.explore}</span><ArrowDown size={15} /></a>
        </div>
        <div className="hero-image" data-reveal role="img" aria-label="Casamento ao ar livre entre flores e luz natural">
          <div className="image-note"><span className="note-dot" /> Massachusetts · New England</div>
          <div className="film-card">
            <video src={heroVideo} autoPlay muted loop playsInline preload="metadata" aria-label={t.film} />
            <span>{t.film}</span>
          </div>
        </div>
        <div className="hero-bottom"><span>EST. WITH LOVE</span><span>WEDDINGS · GATHERINGS · GOOD THINGS</span><span>42° 21&apos; N · 71° 03&apos; W</span></div>
      </section>

      <section id="experience" className="experience section-wrap">
        <div className="section-kicker" data-reveal><span>01</span><span>{t.overline}</span></div>
        <div className="experience-content"><h2 className="font-serif text-balance" data-reveal aria-label={t.sectionTitle.replace('\n', ' ')}>{t.sectionTitle.split('\n').map((line) => <span aria-hidden="true" key={line}>{revealWords(line)}<br /></span>)}</h2><div className="experience-aside" data-reveal><span className="gold-rule" /><p>{t.sectionBody}</p><a href="#services" className="text-link">{t.explore}<ArrowRight size={15} /></a></div></div>
      </section>

      <section id="services" className="services-section">
        <div className="section-wrap">
          <div className="section-kicker" data-reveal><span>02</span><span>{t.servicesLabel}</span></div>
          <h2 className="section-heading font-serif" data-reveal>{revealWords(t.servicesTitle)}</h2>
          <div className="service-list">{t.services.map(([title, description], index) => <article className="service-item" data-reveal key={title} style={{ transitionDelay: `${index * 90}ms` }}><span className="service-index">0{index + 1}</span><div><h3 className="font-serif">{title}</h3><p>{description}</p></div><a href={serviceWhatsappUrl(locale, index)} target="_blank" rel="noreferrer" className="service-arrow" aria-label={`${t.quote}: ${title}`}><ArrowRight size={19} /></a></article>)}</div>
        </div>
      </section>

      <section id="portfolio" className="portfolio-section section-wrap">
        <div className="section-kicker" data-reveal><span>03</span><span>{t.galleryLabel}</span></div>
        <div className="portfolio-heading"><h2 className="font-serif" data-reveal>{revealWords(t.galleryTitle)}</h2><div className="gallery-filters" role="group" aria-label={t.galleryLabel}>{t.filters.map(([key, label]) => <button key={key} className={filter === key ? 'filter-button active' : 'filter-button'} onClick={() => setFilter(key)} aria-pressed={filter === key}>{label}</button>)}</div></div>
        {visibleItems.length ? <div className="portfolio-grid">{visibleItems.map((item, index) => {
          const title = locale === 'pt' ? item.titlePt ?? item.title : locale === 'es' ? item.titleEs ?? item.title : item.title
          const description = locale === 'pt' ? item.descriptionPt ?? item.description : locale === 'es' ? item.descriptionEs ?? item.description : item.description
          return <article className="portfolio-card" data-reveal key={item.slug} style={{ transitionDelay: `${index * 90}ms` }}><div className="portfolio-image"><Image src={item.image} alt={title} fill unoptimized sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="portfolio-caption"><div><h3>{title}</h3><p>{description}</p></div><span aria-hidden="true">↗</span></div></article>
        })}</div> : <div className="portfolio-empty"><p>{t.galleryEmpty}</p><span>LF · EVENT PLANNER</span></div>}
      </section>

      <section id="contact" className="contact-section"><div className="contact-inner" data-reveal><p className="eyebrow"><span />LF EVENT PLANNER · MASSACHUSETTS</p><h2 className="font-serif text-balance">{revealWords(t.ctaTitle)}</h2><p className="contact-copy">{t.ctaBody}</p><a className="button-primary button-light" href={whatsappUrl(locale)} target="_blank" rel="noreferrer">{t.cta}<ArrowRight size={17} /></a><p className="contact-location">{t.location}</p></div><div className="contact-monogram" aria-hidden="true">LF</div></section>
      <footer className="site-footer"><a href="#top" className="footer-brand">LF <span>EVENT PLANNER</span></a><p>{t.footer}</p><div className="footer-right"><span>MASSACHUSETTS, USA</span><a href={whatsappUrl(locale)} target="_blank" rel="noreferrer">WHATSAPP ↗</a></div></footer>
      <a className="whatsapp-float" href={whatsappUrl(locale)} target="_blank" rel="noreferrer" aria-label="WhatsApp" title={t.quote}><MessageCircle aria-hidden="true" size={25} strokeWidth={2.2} /></a>
    </main>
  )
}
