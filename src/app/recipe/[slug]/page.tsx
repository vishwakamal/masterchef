import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import CookingMode from '@/components/recipe/CookingMode'
import HeartButton from '@/components/ui/HeartButton'
import { recipes } from '@/data/recipes'
import { cuisines } from '@/data/cuisines'
import { formatTime, getTotalTime, getDifficultyColor, getCuisineBySlug } from '@/lib/utils'

export function generateStaticParams() {
  return recipes.map(r => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const recipe = recipes.find(r => r.slug === slug)
  if (!recipe) return {}
  return {
    title: `${recipe.name} | MasterChef`,
    description: recipe.description,
  }
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const recipe = recipes.find(r => r.slug === slug)
  if (!recipe) notFound()

  const cuisine = getCuisineBySlug(cuisines, recipe.cuisineSlug)

  return (
    <>
      <Header />
      <main>
        {/* ── Hero Image ────────────────────────────────────────────────────── */}
        <section className="relative h-[50vh] min-h-[360px] overflow-hidden bg-zinc-900">
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            priority
            className="object-cover opacity-70"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-6 pb-10">
            <Link
              href={`/cuisine/${recipe.cuisineSlug}`}
              className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium mb-4 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {recipe.cuisine} cuisine
            </Link>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
              {recipe.name}
            </h1>
          </div>
          {/* Heart button in hero */}
          <div className="absolute top-6 right-6">
            <HeartButton recipeId={recipe.id} className="w-11 h-11" />
          </div>
        </section>

        {/* ── Meta Bar ──────────────────────────────────────────────────────── */}
        <div className="bg-white border-b border-zinc-100 sticky top-16 z-40">
          <div className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap items-center gap-6 justify-between">
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">Prep</span>
                <span className="text-base font-semibold text-zinc-900">{formatTime(recipe.prepTime)}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">Cook</span>
                <span className="text-base font-semibold text-zinc-900">{formatTime(recipe.cookTime)}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">Total</span>
                <span className="text-base font-semibold text-zinc-900">{formatTime(getTotalTime(recipe))}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">Serves</span>
                <span className="text-base font-semibold text-zinc-900">{recipe.servings}</span>
              </div>
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getDifficultyColor(recipe.difficulty)}`}>
                {recipe.difficulty}
              </span>
            </div>
            <CookingMode recipe={recipe} />
          </div>
        </div>

        {/* ── Content ───────────────────────────────────────────────────────── */}
        <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Left: Description + Origin + Tips */}
          <div className="lg:col-span-1 space-y-8">
            {/* Description */}
            <div>
              <p className="text-zinc-700 leading-relaxed">{recipe.description}</p>
            </div>

            {/* Origin Story */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
              <h3 className="font-display font-bold text-zinc-900 mb-3 flex items-center gap-2">
                <span className="text-amber-500">✦</span> Origin Story
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{recipe.originStory}</p>
            </div>

            {/* Ingredients */}
            <div>
              <h3 className="font-display font-bold text-xl text-zinc-900 mb-4">
                Ingredients
                <span className="ml-2 text-sm font-normal text-zinc-400 font-sans">(serves {recipe.servings})</span>
              </h3>
              <ul className="space-y-3">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-rose-400 mt-2" />
                    <span className="text-zinc-800">
                      {ing.amount && <strong>{ing.amount} </strong>}
                      {ing.unit && <span>{ing.unit} </span>}
                      <span>{ing.item}</span>
                      {ing.notes && <span className="text-zinc-400 italic"> — {ing.notes}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map(tag => (
                <span key={tag} className="text-xs bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Instructions + Tips */}
          <div className="lg:col-span-2 space-y-8">
            {/* Instructions */}
            <div>
              <h2 className="font-display font-bold text-2xl text-zinc-900 mb-6">Instructions</h2>
              <ol className="space-y-6">
                {recipe.instructions.map((inst) => (
                  <li key={inst.step} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-zinc-900 text-white text-sm font-bold flex items-center justify-center mt-0.5">
                      {inst.step}
                    </div>
                    <div className="flex-1">
                      <p className="text-zinc-800 leading-relaxed">{inst.instruction}</p>
                      {inst.tip && (
                        <div className="mt-3 flex gap-2 bg-amber-50 border-l-2 border-amber-400 pl-3 py-2 rounded-r-lg">
                          <p className="text-sm text-amber-800 italic">
                            <span className="font-semibold not-italic">Tip: </span>{inst.tip}
                          </p>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Chef Tips */}
            {recipe.tips.length > 0 && (
              <div className="bg-zinc-900 text-white rounded-2xl p-8">
                <h3 className="font-display font-bold text-xl mb-5">
                  Chef&apos;s Tips
                </h3>
                <ul className="space-y-4">
                  {recipe.tips.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm text-zinc-300 leading-relaxed">
                      <span className="flex-shrink-0 text-rose-400 font-bold mt-0.5">→</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* ── More from this cuisine ────────────────────────────────────────── */}
        {cuisine && (
          <div className="border-t border-zinc-100 py-10">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <Link
                href={`/cuisine/${cuisine.slug}`}
                className="inline-flex items-center gap-2 font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
              >
                More {cuisine.name} recipes
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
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
