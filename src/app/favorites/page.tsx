'use client'

import Link from 'next/link'
import RecipeCard from '@/components/ui/RecipeCard'
import Header from '@/components/layout/Header'
import { useFavorites } from '@/hooks/useFavorites'
import { recipes } from '@/data/recipes'

export default function FavoritesPage() {
  const { favorites, hydrated } = useFavorites()

  const saved = recipes.filter(r => favorites.has(r.id))

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12 min-h-[60vh]">
        <div className="mb-10">
          <h1 className="font-display text-5xl font-bold text-zinc-900 mb-3">Saved Recipes</h1>
          {hydrated && saved.length > 0 && (
            <p className="text-zinc-500 text-lg">{saved.length} {saved.length === 1 ? 'recipe' : 'recipes'} saved</p>
          )}
        </div>

        {!hydrated ? (
          <div className="py-24 text-center text-zinc-400">Loading...</div>
        ) : saved.length === 0 ? (
          <div className="py-24 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-rose-50 mb-6">
              <svg className="w-9 h-9 text-rose-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <p className="text-xl font-display font-bold text-zinc-800 mb-2">No saved recipes yet</p>
            <p className="text-zinc-500 mb-8">Tap the heart on any recipe to save it here.</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full font-medium hover:bg-zinc-700 transition-colors"
            >
              Browse recipes
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {saved.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-100 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <Link href="/" className="font-display font-bold text-zinc-800">
            Master<span className="text-rose-600">Chef</span>
          </Link>
          <p>12 cuisines · 40+ authentic recipes</p>
        </div>
      </footer>
    </>
  )
}
