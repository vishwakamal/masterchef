export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

export interface Ingredient {
  amount: string
  unit: string
  item: string
  notes?: string
}

export interface Instruction {
  step: number
  instruction: string
  tip?: string
}

export interface Recipe {
  id: string
  slug: string
  name: string
  description: string
  cuisine: string
  cuisineSlug: string
  originStory: string
  difficulty: Difficulty
  prepTime: number
  cookTime: number
  servings: number
  ingredients: Ingredient[]
  instructions: Instruction[]
  tips: string[]
  imageUrl: string
  tags: string[]
  featured?: boolean
}

export interface Cuisine {
  id: string
  slug: string
  name: string
  region: string
  description: string
  tagline: string
  color: string
  accentColor: string
  lightBg: string
  textColor: string
  imageUrl: string
  heroImageUrl: string
}
