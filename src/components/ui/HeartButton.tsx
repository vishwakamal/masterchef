'use client'

import { useFavorites } from '@/hooks/useFavorites'

interface HeartButtonProps {
  recipeId: string
  className?: string
}

export default function HeartButton({ recipeId, className = '' }: HeartButtonProps) {
  const { isFavorite, toggle, hydrated } = useFavorites()

  if (!hydrated) return null

  const saved = isFavorite(recipeId)

  return (
    <button
      onClick={e => { e.preventDefault(); e.stopPropagation(); toggle(recipeId) }}
      aria-label={saved ? 'Remove from favorites' : 'Save to favorites'}
      className={`flex items-center justify-center w-9 h-9 rounded-full transition-all duration-200 ${
        saved
          ? 'bg-rose-500 text-white shadow-md scale-110'
          : 'bg-white/80 backdrop-blur-sm text-zinc-400 hover:text-rose-500 hover:bg-white shadow'
      } ${className}`}
    >
      <svg
        className="w-4 h-4"
        fill={saved ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  )
}
