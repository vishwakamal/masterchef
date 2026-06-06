import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/layout/Header'
import RecipeCard from '@/components/ui/RecipeCard'
import CuisineCard from '@/components/ui/CuisineCard'
import { cuisines } from '@/data/cuisines'
import { recipes } from '@/data/recipes'
import { getRecipesByCuisine } from '@/lib/utils'

export default function HomePage() {
  const featured = recipes.filter(r => r.featured)
  const cuisinesWithCount = cuisines.map(c => ({
    cuisine: c,
    count: getRecipesByCuisine(recipes, c.slug).length,
  }))

  return (
    <>
      <Header />
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative bg-zinc-950 text-white overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=80"
              alt="World cuisines"
              fill
              priority
              className="object-cover opacity-30"
              sizes="100vw"
            />
          </div>
          <div className="relative max-w-6xl mx-auto px-6 py-32 md:py-44">
            <p className="text-rose-400 text-sm font-semibold uppercase tracking-widest mb-4">
              12 Cuisines · 40+ Recipes
            </p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight max-w-3xl">
              The world tastes<br />
              <span className="text-rose-400">extraordinary</span>.
            </h1>
            <p className="mt-6 text-lg text-zinc-300 max-w-xl leading-relaxed">
              Explore authentic recipes and culinary stories from Japan to Korea,
              Ethiopia to Peru, Lebanon to Spain — with the techniques that actually matter.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/search"
                className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white font-medium px-8 py-3.5 rounded-full transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Find a recipe
              </Link>
              <a
                href="#cuisines"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white/70 text-white font-medium px-8 py-3.5 rounded-full transition-colors"
              >
                Browse cuisines
              </a>
            </div>
          </div>
        </section>

        {/* ── Featured Recipes ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-rose-600 text-xs font-semibold uppercase tracking-widest mb-2">Editors&apos; picks</p>
              <h2 className="font-display text-4xl font-bold text-zinc-900">Featured Recipes</h2>
            </div>
            <Link
              href="/search"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors hidden sm:block"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>

        {/* ── Cuisine Grid ─────────────────────────────────────────────────── */}
        <section id="cuisines" className="bg-zinc-950 text-white py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-10">
              <p className="text-rose-400 text-xs font-semibold uppercase tracking-widest mb-2">World cuisines</p>
              <h2 className="font-display text-4xl font-bold">Explore by origin</h2>
              <p className="mt-3 text-zinc-400 text-lg">
                Every cuisine is a story. Pick yours.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {cuisinesWithCount.map(({ cuisine, count }) => (
                <CuisineCard key={cuisine.id} cuisine={cuisine} recipeCount={count} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Philosophy strip ─────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="bg-zinc-900 text-white rounded-3xl p-10 md:p-16 text-center">
            <p className="font-display text-3xl md:text-4xl font-bold leading-snug max-w-2xl mx-auto">
              "Every dish has an origin story.<br />
              <span className="text-rose-400">Knowing it makes it taste better.</span>"
            </p>
            <p className="mt-6 text-zinc-400">
              Each recipe includes the cultural history, the technique, and the tips that actually work.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-100 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <span className="font-display font-bold text-zinc-800">
            Master<span className="text-rose-600">Chef</span>
          </span>
          <p>12 cuisines · 40+ authentic recipes · built with Next.js</p>
        </div>
      </footer>
    </>
  )
}
