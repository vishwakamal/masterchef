'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import RecipeCard from '@/components/ui/RecipeCard'
import { recipes } from '@/data/recipes'
import { searchRecipes, getTotalTime } from '@/lib/utils'
import type { Difficulty } from '@/types'

const ALL_DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced']
const ALL_CUISINES = Array.from(new Set(recipes.map(r => r.cuisine))).sort()

const TIME_FILTERS = [
  { label: '≤ 30 min', max: 30 },
  { label: '≤ 1 hour', max: 60 },
  { label: '≤ 2 hours', max: 120 },
]

// Collect all unique tags sorted by frequency
const tagFreq = recipes.flatMap(r => r.tags).reduce<Record<string, number>>((acc, t) => {
  acc[t] = (acc[t] ?? 0) + 1
  return acc
}, {})
const POPULAR_TAGS = Object.entries(tagFreq)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 16)
  .map(([t]) => t)

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [cuisine, setCuisine] = useState('')
  const [maxTime, setMaxTime] = useState<number | null>(null)
  const [activeTag, setActiveTag] = useState('')

  const results = useMemo(() => {
    let list = query.trim() ? searchRecipes(recipes, query.trim()) : recipes
    if (difficulty) list = list.filter(r => r.difficulty === difficulty)
    if (cuisine) list = list.filter(r => r.cuisine === cuisine)
    if (maxTime) list = list.filter(r => getTotalTime(r) <= maxTime)
    if (activeTag) list = list.filter(r => r.tags.includes(activeTag))
    return list
  }, [query, difficulty, cuisine, maxTime, activeTag])

  const hasFilters = !!difficulty || !!cuisine || !!maxTime || !!activeTag
  const clearFilters = () => { setDifficulty(''); setCuisine(''); setMaxTime(null); setActiveTag('') }

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* ── Heading ─────────────────────────────────────────────────────── */}
        <div className="mb-10">
          <h1 className="font-display text-5xl font-bold text-zinc-900 mb-3">Find a Recipe</h1>
          <p className="text-zinc-500 text-lg">
            Search across {recipes.length} recipes from 12 world cuisines.
          </p>
        </div>

        {/* ── Search bar ──────────────────────────────────────────────────── */}
        <div className="relative mb-6">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by dish, ingredient, or cuisine..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-zinc-200 bg-white text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-rose-500 text-lg shadow-sm"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* ── Filters row ─────────────────────────────────────────────────── */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {/* Difficulty */}
          {ALL_DIFFICULTIES.map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(prev => prev === d ? '' : d)}
              className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                difficulty === d
                  ? 'bg-zinc-900 border-zinc-900 text-white'
                  : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
              }`}
            >
              {d}
            </button>
          ))}

          <span className="h-5 w-px bg-zinc-200 hidden sm:block" />

          {/* Time */}
          {TIME_FILTERS.map(({ label, max }) => (
            <button
              key={max}
              onClick={() => setMaxTime(prev => prev === max ? null : max)}
              className={`text-sm font-medium px-4 py-2 rounded-full border transition-colors ${
                maxTime === max
                  ? 'bg-amber-500 border-amber-500 text-white'
                  : 'border-zinc-200 text-zinc-600 hover:border-zinc-400'
              }`}
            >
              {label}
            </button>
          ))}

          <span className="h-5 w-px bg-zinc-200 hidden sm:block" />

          {/* Cuisine */}
          <select
            value={cuisine}
            onChange={e => setCuisine(e.target.value)}
            className="text-sm font-medium px-4 py-2 rounded-full border border-zinc-200 bg-white text-zinc-600 focus:outline-none focus:ring-2 focus:ring-rose-500 hover:border-zinc-400 transition-colors"
          >
            <option value="">All cuisines</option>
            {ALL_CUISINES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {hasFilters && (
            <button
              onClick={clearFilters}
              className="text-sm text-rose-600 hover:text-rose-800 font-medium transition-colors"
            >
              Clear all
            </button>
          )}
        </div>

        {/* ── Tag chips ───────────────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2 mb-8">
          {POPULAR_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(prev => prev === tag ? '' : tag)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                activeTag === tag
                  ? 'bg-rose-600 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* ── Results count ───────────────────────────────────────────────── */}
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            <span className="font-semibold text-zinc-800">{results.length}</span>{' '}
            {results.length === 1 ? 'recipe' : 'recipes'}
            {query && (
              <span> matching "<strong className="text-zinc-700">{query}</strong>"</span>
            )}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-5xl mb-4">🍽️</p>
            <p className="text-xl font-display font-bold text-zinc-800 mb-2">No recipes found</p>
            <p className="text-zinc-500">Try a different search term or clear your filters.</p>
            <button
              onClick={() => { setQuery(''); clearFilters() }}
              className="mt-6 text-sm font-medium text-rose-600 hover:text-rose-800 transition-colors"
            >
              Reset all
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-100 py-10 mt-16">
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
