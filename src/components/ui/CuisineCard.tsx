import Link from 'next/link'
import Image from 'next/image'
import { Cuisine } from '@/types'

interface CuisineCardProps {
  cuisine: Cuisine
  recipeCount?: number
}

export default function CuisineCard({ cuisine, recipeCount }: CuisineCardProps) {
  return (
    <Link href={`/cuisine/${cuisine.slug}`} className="group block">
      <article className="relative overflow-hidden rounded-2xl shadow-sm border border-zinc-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white">
        <div className="relative h-44 overflow-hidden">
          <Image
            src={cuisine.imageUrl}
            alt={cuisine.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${cuisine.color}ee 0%, ${cuisine.color}66 50%, transparent 100%)` }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-display font-bold text-xl text-white leading-tight">{cuisine.name}</h3>
            <p className="text-xs text-white/80 mt-0.5">{cuisine.region}</p>
          </div>
        </div>
        <div className="p-4" style={{ backgroundColor: cuisine.lightBg }}>
          <p className="text-sm italic font-medium" style={{ color: cuisine.accentColor }}>
            "{cuisine.tagline}"
          </p>
          {recipeCount !== undefined && (
            <p className="text-xs mt-2" style={{ color: cuisine.textColor, opacity: 0.7 }}>
              {recipeCount} {recipeCount === 1 ? 'recipe' : 'recipes'}
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}
