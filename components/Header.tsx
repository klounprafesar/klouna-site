'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const routes = [
  { title: 'Главная', href: '/' },
  { title: 'О себе', href: '/about' },
  { title: 'Галерея', href: '/gallery' },
  { title: 'Видео', href: '/video' },
  { title: 'Контакты', href: '/contacts' },
]

export default function Header() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <nav className="mx-auto max-w-5xl px-4 h-14 flex items-center gap-6">
        <Link href="/" className="font-semibold tracking-tight">KLouna</Link>
        <div className="ml-auto flex gap-4 text-sm">
          {routes.map(r => (
            <Link
              key={r.href}
              href={r.href}
              className={
                'px-2 py-1 rounded hover:bg-neutral-100 ' +
                (pathname === r.href ? 'font-medium underline' : '')
              }
            >{r.title}</Link>
          ))}
        </div>
      </nav>
    </header>
  )
}
