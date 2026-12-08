import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { reviews, services, team } from './data'

const links = [['#about','О нас'],['#services','Услуги'],['#team','Мастера'],['#gallery','Галерея'],['#contacts','Контакты']]
const photos = ['interior', 'craft', 'portrait']
const asset = (name: string, width: number) => import.meta.env.BASE_URL + 'images/' + name + '-' + width + '.webp'
const imageSet = (name: string, widths: number[]) =>
  widths.map(width => asset(name, width) + ' ' + width + 'w').join(', ')

const cardSizes = '(max-width: 520px) calc(100vw - 36px), (max-width: 720px) 30vw, (max-width: 1392px) 31vw, 414px'

function Photo({ name, alt, sizes }: { name: string; alt: string; sizes: string }) {
  return <img src={asset(name, 512)} srcSet={imageSet(name, [320, 512])}
    sizes={sizes} width={512} height={1024} alt={alt} loading="lazy" decoding="async" />
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [service, setService] = useState('')
  const [master, setMaster] = useState('')
  const [status, setStatus] = useState('')
  const [formReady, setFormReady] = useState(false)

  useEffect(() => setFormReady(true), [])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim().normalize('NFC')
    const phone = String(fields.get('phone')).trim()
    const nameField = event.currentTarget.elements.namedItem('name') as HTMLInputElement
    const phoneField = event.currentTarget.elements.namedItem('phone') as HTMLInputElement
    if (!/^(?:\p{L}\p{M}*)+(?:[\s'’\p{Pd}](?:\p{L}\p{M}*)+)*$/u.test(name)) {
      setStatus('Введите имя буквами. Можно использовать пробелы, дефисы и апострофы между частями имени.')
      nameField.setAttribute('aria-invalid', 'true')
      nameField.focus()
      return
    }
    const compactPhone = phone.replace(/\s/g, '')
    const digits = compactPhone.replace(/[+()-]/g, '')
    const validFormat = /^\+?\d*(?:\(\d{3}\))?\d+(?:-\d+)*$/.test(compactPhone)
    if (!validFormat || !/^(?:[78])?\d{10}$/.test(digits) || (compactPhone.startsWith('+') && !/^7\d{10}$/.test(digits))) {
      setStatus('Проверьте номер телефона. Пример: +7 900 000-00-00.')
      phoneField.setAttribute('aria-invalid', 'true')
      phoneField.focus()
      return
    }
    setStatus('Данные прошли проверку. Это демонстрация: заявка не отправлена, реальная запись не создана.')
  }

  return <>
    <header className="header"><div className="shell top">
      <a className="brand" href="#home" aria-label="BLACKWOOD — на главную"><span className="brand-mark" aria-hidden="true">✦</span><span>BLACKWOOD<small>МУЖСКАЯ ПАРИКМАХЕРСКАЯ</small></span></a>
      <button className="menu" aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? 'Закрыть' : 'Меню'}</button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Основная навигация">{links.map(([href,label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>
      <a className="button outline header-book" href="#booking">Записаться <span>↗</span></a>
    </div></header>
    <main>
      <section id="home" className="hero">
        <img className="hero-photo" src={asset('hero', 1536)} srcSet={imageSet('hero', [960, 1280, 1536])}
          sizes="(max-width: 720px) 885px, max(100vw, clamp(870px, 117svh, 1350px))"
          width={1536} height={1024} alt="" fetchPriority="high" />
        <div className="shell hero-content">
          <p className="eyebrow"><span /> БАРБЕРШОП · ВЛАДИВОСТОК</p>
          <h1>Стиль.<br/><em>Характер.</em><br/>BLACKWOOD.</h1>
          <p className="hero-copy">Мужские стрижки, точная работа с бородой и время, которое принадлежит вам.</p>
          <a className="button" href="#booking">Записаться на стрижку <span>↗</span></a>
        </div>
        <a className="hero-scroll" href="#about" aria-label="Перейти к разделу о нас">↓</a>
      </section>
      <section id="about" className="section shell about">
        <div><p className="eyebrow"><span /> О БАРБЕРШОПЕ</p><h2>Всё начинается<br/>с деталей.</h2><p className="intro">В BLACKWOOD подбирают стрижку под форму лица, структуру волос и ваш привычный уход. В работе важна каждая деталь — от контура висков до того, как стрижка отрастает.</p><p className="muted">BLACKWOOD — демонстрационный проект. Мастера, цены, отзывы и контакты приведены для примера.</p></div>
        <Photo name="interior" alt="Кресло в барбершопе с тёплым освещением" sizes="(max-width: 720px) 94vw, (max-width: 1392px) 45vw, 622px" />
      </section>
      <section id="services" className="section band"><div className="shell split">
        <div><p className="eyebrow"><span /> ПРАЙС</p><h2>Услуги и цены</h2><p className="muted">Демонстрационные цены</p></div>
        <ul className="price-list">{services.map(([name, description, price]) => <li key={name}><a href="#booking" onClick={() => setService(name)}><span><strong>{name}</strong><small>{description}</small></span><b>{price} ₽ <i>↗</i></b></a></li>)}</ul>
      </div></section>
      <section id="team" className="section shell"><p className="eyebrow"><span /> КОМАНДА · ДЕМО</p><h2>Наши мастера</h2><div className="cards">{team.map(([name, title, specialty], i) => <article key={name}><Photo name={'master-' + (i + 1)} alt="" sizes={cardSizes} /><div className="card-copy"><p className="eyebrow">{title}</p><h3>{name}</h3><p className="muted">{specialty}</p><a className="text-link" href="#booking" onClick={() => setMaster(name)}>Выбрать мастера ↗</a></div></article>)}</div></section>
      <section id="gallery" className="section band"><div className="shell"><p className="eyebrow"><span /> ГАЛЕРЕЯ · ДЕМО</p><h2>Форма и фактура</h2><div className="gallery">{photos.map((photo, i) => <figure key={photo}><Photo name={photo} alt={['Интерьер барбершопа','Работа мастера над стрижкой','Портрет со стрижкой и оформленной бородой'][i]} sizes={i === 2 ? cardSizes : '(max-width: 520px) 46vw, ' + cardSizes} /><figcaption>{['Интерьер','В кресле','Стрижка и борода'][i]}</figcaption></figure>)}</div></div></section>
      <section className="section shell"><p className="eyebrow"><span /> ОТЗЫВЫ · ДЕМО</p><h2>После стрижки</h2><div className="cards reviews">{reviews.map(([name, quote]) => <figure key={name}><span className="quote" aria-hidden="true">“</span><blockquote>{quote}</blockquote><figcaption>{name}</figcaption></figure>)}</div></section>
      <section id="booking" className="section band"><div className="shell split"><div><p className="eyebrow"><span /> ОНЛАЙН-ЗАПИСЬ</p><h2>Ваше время</h2><p className="intro" id="demo-note">Демонстрационная форма. Реальная запись не производится. Можно использовать вымышленные имя и телефон.</p></div>
        <form aria-describedby="demo-note" onSubmit={submit} onChange={event => {
          event.currentTarget.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid')
          setStatus('')
        }}>
          <div className="fields"><label>Имя<input name="name" autoComplete="given-name" autoCapitalize="words" enterKeyHint="next" aria-describedby="booking-status" required maxLength={70} placeholder="Александр" /></label>
          <label>Телефон<input type="tel" name="phone" inputMode="tel" autoComplete="tel" enterKeyHint="next" aria-describedby="booking-status" required maxLength={25} placeholder="+7 900 000-00-00" /></label>
          <label>Услуга<select name="service" required value={service} onChange={event => setService(event.target.value)}><option value="">Выберите услугу</option>{services.map(([name]) => <option key={name}>{name}</option>)}</select></label>
          <label>Мастер<select name="master" value={master} onChange={event => setMaster(event.target.value)}><option value="">Любой мастер</option>{team.map(([name]) => <option key={name}>{name}</option>)}</select></label></div>
          <button className="button" type="submit" disabled={!formReady}>Проверить заявку <span>↗</span></button><p className="status" id="booking-status" role="status">{status}</p>
          <noscript><p className="muted">Для проверки демонстрационной заявки включите JavaScript.</p></noscript>
        </form></div></section>
    </main>
    <footer id="contacts"><div className="shell section split"><div><p className="eyebrow"><span /> КОНТАКТЫ · ДЕМО</p><h2>BLACKWOOD</h2></div><div className="contact"><p>Владивосток, ул. Примерная, 12</p><p>Ежедневно с 10:00 до 21:00</p><p>+7 (000) 000-00-00</p></div></div><div className="shell foot"><span>BLACKWOOD · Демонстрационный сайт</span><a href="#home">Наверх ↑</a></div></footer>
  </>
}


