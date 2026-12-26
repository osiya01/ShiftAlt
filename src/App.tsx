import { BadgePercent, ShieldCheck, Truck, HeartHandshake } from 'lucide-react'
import Header from './components/Header'
import { Img, Logo, Reveal } from './components/ui'
import { contacts, images, nav, products } from './data'
const why = [
  [BadgePercent, 'Доступные цены', 'Техника для учёбы, работы и игр по разумной стоимости.'],
  [ShieldCheck, 'Подбор качественной техники', 'Поможем выбрать устройство под ваши задачи и бюджет.'],
  [Truck, 'Доставка по Таджикистану', 'Отправим заказ не только по Душанбе.'],
  [HeartHandshake, 'Внимание к каждому', 'Ответим на вопросы и подскажем без спешки.'],
] as const

export default function App() {
  return (<>
    <Header />
    <main>
      <section id="home" className="relative pt-28 pb-20 lg:pt-36">
        <div className="pointer-events-none absolute right-0 top-10 h-[34rem] w-[34rem] rounded-full bg-neon/20 blur-[130px]" />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h1 className="text-[clamp(1.9rem,8vw,3.6rem)] font-extrabold leading-[1.12] lg:text-5xl xl:text-[3.4rem]">ТЕХНОЛОГИИ ДЛЯ ТВОЕГО МИРА</h1>
            <p className="mt-6 max-w-lg text-lg text-mute">Техника и аксессуары для работы, учёбы и игр. Всё необходимое для твоего комфортного цифрового пространства.</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#contacts" className="key">Связаться с нами</a>
              <a href="#products" className="key key-dark">Посмотреть товары</a>
            </div>
          </div>
          <div className="relative pb-16">
            <Img src={images.hero} loading="eager" fetchPriority="high" alt="Механическая клавиатура с подсветкой" className="aspect-[4/3] rounded-3xl ring-1 ring-neon/40 shadow-[0_0_70px_#ff174433]" />
            <Img src={images.heroMouse} alt="Игровая мышь" className="absolute bottom-0 left-3 aspect-square w-2/5 rounded-2xl border-4 border-bg" />
            <Img src={images.heroHeadset} alt="Наушники" className="absolute bottom-4 right-3 aspect-square w-1/3 rounded-2xl border-4 border-bg" />
          </div>
        </div>
      </section>

      <section id="about" className="bg-bg2 py-20 lg:py-28">
        <Reveal className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Img src={images.about} alt="Компьютерное рабочее место" className="aspect-[4/3] rounded-3xl" />
          <div>
            <h2>Знакомьтесь, SHIFTALT</h2>
            <p className="mt-6 text-mute leading-relaxed">SHIFTALT — магазин современной техники и аксессуаров в Душанбе. Мы предлагаем товары для работы, учёбы, игр и повседневной жизни.</p>
            <p className="mt-4 text-mute leading-relaxed">Наша цель — сделать качественную технику доступнее и помочь каждому найти подходящие устройства.</p>
          </div>
        </Reveal>
      </section>

      <section id="products" className="py-20 lg:py-28">
        <Reveal className="wrap">
          <h2>Что вы найдёте у нас?</h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map(([title, text, src]) => (
              <li key={title} className="group overflow-hidden rounded-2xl bg-card ring-1 ring-white/10 transition hover:ring-neon hover:shadow-[0_0_35px_#ff174433]">
                <Img src={src} alt={title} className="aspect-[4/3]" />
                <div className="p-5"><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm text-mute">{text}</p></div>
              </li>))}
          </ul>
        </Reveal>
      </section>

      <section id="why" className="bg-bg2 py-20 lg:py-28">
        <Reveal className="wrap">
          <h2>Почему SHIFTALT?</h2>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {why.map(([Icon, title, text]) => (
              <li key={title} className="border-t border-neon/50 pt-6">
                <Icon className="text-neon" size={32} strokeWidth={1.5} />
                <h3 className="mt-4 text-base font-semibold">{title}</h3><p className="mt-2 text-sm text-mute">{text}</p>
              </li>))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="promo" className="py-20">
        <Reveal className="wrap">
          <div className="relative overflow-hidden rounded-3xl ring-1 ring-neon/40">
            <Img src={images.promo} alt="" className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-red/30" />
            <div className="relative px-6 py-16 sm:px-12 sm:py-24">
              <h2 id="promo">ОБНОВИ СВОЙ SETUP</h2>
              <p className="my-6 max-w-md text-zinc-300">Найди технику, которая сделает твою работу и отдых комфортнее.</p>
              <a href="#contacts" className="key">Связаться с нами</a>
            </div>
          </div>
        </Reveal>
      </section>

      <section id="contacts" className="py-20 lg:py-28">
        <Reveal className="wrap">
          <h2>Свяжитесь с нами</h2>
          <p className="mt-5 max-w-xl text-mute">Есть вопросы или хотите сделать заказ? Напишите или позвоните нам. Мы будем рады помочь!</p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {contacts.map(({ Icon, label, value, href }) => (
              <li key={label}><a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                className="flex items-center gap-4 rounded-2xl bg-card p-5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-neon">
                <Icon className="shrink-0 text-neon" />
                <span><span className="block text-sm text-mute">{label}</span><span className="font-bold break-all">{value}</span></span>
              </a></li>))}
          </ul>
        </Reveal>
      </section>
    </main>

    <footer className="border-t border-white/10 bg-bg2 pt-14 pb-8 text-sm text-mute">
      <div className="wrap grid gap-10 md:grid-cols-3">
        <div><div className="text-white"><Logo /></div><p className="mt-4 max-w-xs">Современный магазин техники и аксессуаров с доступными ценами.</p><p className="mt-3">Душанбе, Таджикистан</p></div>
        <nav aria-label="Навигация в подвале" className="flex flex-col gap-2">{nav.map(([id, t]) => <a key={id} href={`#${id}`} className="hover:text-neon">{t}</a>)}</nav>
        <address className="flex flex-col gap-3 not-italic">{contacts.map(({ Icon, label, value, href }) => (
          <a key={label} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="flex items-center gap-3 hover:text-neon">
            <Icon size={18} /><span className="sr-only">{label}: </span>{value}</a>))}</address>
      </div>
      <p className="wrap mt-10">© 2026 SHIFTALT. Все права защищены.</p>
    </footer>
  </>)
}
