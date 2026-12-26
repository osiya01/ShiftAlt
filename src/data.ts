import { Phone, MessageCircle, Send, Facebook } from 'lucide-react'
// ФОТО: замените ссылки на снимки своих товаров (файлы в public/, например '/keyboard.webp')
const u = (id: string, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`
export const images = {
  hero: u('1595225476474-87563907a212', 1100),
  heroMouse: u('1615663245857-ac93bb7c39e7', 500),
  heroHeadset: u('1618366712010-f4ae9c647dcb', 500),
  about: u('1593640408182-31c70c8268f5', 1000),
  promo: u('1547394765-185e1e68f34e', 1400),
}
export const products = [
  ['Механические клавиатуры', 'Чёткий отклик для игр, кода и долгой печати.', u('1587829741301-dc798b83add3')],
  ['Компьютерные мыши', 'Проводные и беспроводные, для работы и игр.', u('1527814050087-3793815479db')],
  ['Игровые наушники', 'Погружение в игру и удобное общение с командой.', u('1618366712010-f4ae9c647dcb')],
  ['Коврики для мыши', 'Ровное скольжение и порядок на столе.', u('1616588589676-62b3bd4ff6d2')],
  ['Компьютерные аксессуары', 'Полезные мелочи для удобного рабочего места.', u('1518770660439-4636190af475')],
  ['Другая техника', 'Устройства для учёбы, офиса и дома.', u('1498050108023-c5249f4df085')],
]
export const nav = [['home','Главная'],['about','О магазине'],['products','Наши товары'],['why','Преимущества'],['contacts','Контакты']]
export const contacts = [
  { Icon: Phone, label: 'Телефон', value: '+992 989 88 11 12', href: 'tel:+992989881112' },
  { Icon: MessageCircle, label: 'WhatsApp', value: '+992 989 88 11 12', href: 'https://wa.me/992989881112' },
  { Icon: Send, label: 'Telegram', value: '@ShiftAltj', href: 'https://t.me/ShiftAltj' },
  { Icon: Facebook, label: 'Facebook', value: 'ShiftAlt.tj', href: 'https://www.facebook.com/ShiftAlt.tj/' },
]
