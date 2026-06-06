'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import FavoritesCount from './FavoritesCount'

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-display font-bold tracking-tight text-zinc-900">
            Master<span className="text-rose-600">Chef</span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hidden sm:block ${
              pathname === '/' ? 'text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'
            }`}
          >
            Cuisines
          </Link>
          <Link
            href="/favorites"
            className={`flex items-center gap-1.5 text-sm font-medium transition-colors px-3 py-2 rounded-full ${
              pathname === '/favorites'
                ? 'bg-rose-50 text-rose-600'
                : 'text-zinc-500 hover:text-rose-600'
            }`}
          >
            <svg className="w-4 h-4" fill={pathname === '/favorites' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="hidden sm:inline">Saved</span>
            <FavoritesCount />
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-2 text-sm font-medium bg-zinc-900 text-white px-4 py-2 rounded-full hover:bg-zinc-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="hidden sm:inline">Search</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
