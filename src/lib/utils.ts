import { Recipe, Cuisine } from '@/types'

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function getTotalTime(recipe: Recipe): number {
  return recipe.prepTime + recipe.cookTime
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'Beginner': return 'text-emerald-600 bg-emerald-50 border-emerald-200'
    case 'Intermediate': return 'text-amber-600 bg-amber-50 border-amber-200'
    case 'Advanced': return 'text-rose-600 bg-rose-50 border-rose-200'
    default: return 'text-gray-600 bg-gray-50 border-gray-200'
  }
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function getCuisineBySlug(cuisines: Cuisine[], slug: string): Cuisine | undefined {
  return cuisines.find(c => c.slug === slug)
}

export function getRecipesByCuisine(recipes: Recipe[], cuisineSlug: string): Recipe[] {
  return recipes.filter(r => r.cuisineSlug === cuisineSlug)
}

export function searchRecipes(recipes: Recipe[], query: string): Recipe[] {
  const q = query.toLowerCase()
  return recipes.filter(r =>
    r.name.toLowerCase().includes(q) ||
    r.cuisine.toLowerCase().includes(q) ||
    r.description.toLowerCase().includes(q) ||
    r.tags.some(t => t.toLowerCase().includes(q)) ||
    r.ingredients.some(i => i.item.toLowerCase().includes(q))
  )
}
