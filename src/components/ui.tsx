import { useEffect, useRef, type ReactNode, type ImgHTMLAttributes } from 'react'
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('show'); o.disconnect() } }, { threshold: 0.1 })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}
export const Img = ({ className = '', ...p }: ImgHTMLAttributes<HTMLImageElement>) => (
  <div className={`photo overflow-hidden ${className}`}>
    <img loading="lazy" decoding="async" {...p} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      onError={e => { e.currentTarget.style.visibility = 'hidden' }} />
  </div>
)
export const Logo = () => (
  <a href="#home" className="flex items-center gap-2" aria-label="SHIFTALT — на главную">
    <img src="/logo.png" alt="" width="84" height="32" /><span className="font-display font-extrabold tracking-wide">SHIFTALT</span>
  </a>
)
