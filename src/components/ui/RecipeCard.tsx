import Link from 'next/link'
import Image from 'next/image'
import { Recipe } from '@/types'
import { formatTime, getTotalTime, getDifficultyColor } from '@/lib/utils'
import HeartButton from './HeartButton'

interface RecipeCardProps {
  recipe: Recipe
  compact?: boolean
}

export default function RecipeCard({ recipe, compact = false }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.slug}`} className="group block">
      <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
        <div className="relative overflow-hidden" style={{ height: compact ? '180px' : '220px' }}>
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <span
            className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${getDifficultyColor(recipe.difficulty)}`}
          >
            {recipe.difficulty}
          </span>
          <div className="absolute top-3 right-3">
            <HeartButton recipeId={recipe.id} />
          </div>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-rose-600 uppercase tracking-wider mb-1">{recipe.cuisine}</p>
          <h3 className="font-display font-semibold text-zinc-900 leading-snug mb-2 group-hover:text-rose-700 transition-colors">
            {recipe.name}
          </h3>
          {!compact && (
            <p className="text-sm text-zinc-500 line-clamp-2 mb-3">{recipe.description}</p>
          )}
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(getTotalTime(recipe))}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {recipe.servings} servings
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
}
