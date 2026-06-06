import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import RecipeCard from '@/components/ui/RecipeCard'
import { cuisines } from '@/data/cuisines'
import { recipes } from '@/data/recipes'
import { getCuisineBySlug, getRecipesByCuisine } from '@/lib/utils'

export function generateStaticParams() {
  return cuisines.map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cuisine = getCuisineBySlug(cuisines, slug)
  if (!cuisine) return {}
  return {
    title: `${cuisine.name} Cuisine | MasterChef`,
    description: cuisine.description,
  }
}

export default async function CuisinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const cuisine = getCuisineBySlug(cuisines, slug)
  if (!cuisine) notFound()

  const cuisineRecipes = getRecipesByCuisine(recipes, slug)

  return (
    <>
      <Header />
      <main>
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden" style={{ backgroundColor: cuisine.color }}>
          <div className="absolute inset-0">
            <Image
              src={cuisine.heroImageUrl}
              alt={cuisine.name}
              fill
              priority
              className="object-cover opacity-25"
              sizes="100vw"
            />
          </div>
          <div className="relative max-w-6xl mx-auto px-6 py-28 md:py-36">
            <Link
              href="/#cuisines"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium mb-8 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              All cuisines
            </Link>
            <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: cuisine.accentColor }}>
              {cuisine.region}
            </p>
            <h1 className="font-display text-6xl md:text-7xl font-bold text-white leading-tight">
              {cuisine.name}
            </h1>
            <p className="mt-4 text-xl italic text-white/70 font-display">"{cuisine.tagline}"</p>
            <p className="mt-6 text-white/80 text-lg max-w-2xl leading-relaxed">{cuisine.description}</p>
          </div>
        </section>

        {/* ── Recipes ───────────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-10">
            <h2 className="font-display text-4xl font-bold text-zinc-900">
              {cuisineRecipes.length} {cuisine.name} {cuisineRecipes.length === 1 ? 'Recipe' : 'Recipes'}
            </h2>
            <p className="mt-2 text-zinc-500">
              From beginner-friendly classics to advanced technique showcases.
            </p>
          </div>
          {cuisineRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cuisineRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center text-zinc-400">
              <p className="text-lg">Recipes coming soon.</p>
            </div>
          )}
        </section>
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
