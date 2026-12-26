import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav } from '../data'
import { Logo } from './ui'
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bg/85 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Меню">{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-16 flex-col gap-4 border-b border-white/10 bg-bg p-6 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}>
          {nav.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-sm text-mute hover:text-white">{t}</a>)}
          <a href="#contacts" onClick={() => setOpen(false)} className="key !py-2 text-sm">Связаться с нами</a>
        </nav>
      </div>
    </header>
  )
}
