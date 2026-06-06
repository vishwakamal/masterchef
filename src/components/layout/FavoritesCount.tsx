'use client'

import { useFavorites } from '@/hooks/useFavorites'

export default function FavoritesCount() {
  const { favorites, hydrated } = useFavorites()
  if (!hydrated || favorites.size === 0) return null
  return (
    <span className="flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-rose-500 text-white text-[10px] font-bold rounded-full">
      {favorites.size}
    </span>
  )
}
