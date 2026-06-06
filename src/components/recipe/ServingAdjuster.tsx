'use client'

import { useState } from 'react'
import { Recipe } from '@/types'

function scaleAmount(amount: string, factor: number): string {
  // Handle fractions like ½, ¼, ¾
  const fractions: Record<string, number> = {
    '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 0.333, '⅔': 0.667, '⅛': 0.125,
  }

  // Try to parse as number (may contain fraction chars)
  let num: number | null = null

  if (fractions[amount.trim()]) {
    num = fractions[amount.trim()]
  } else if (!isNaN(Number(amount))) {
    num = Number(amount)
  } else {
    // Try mixed number like "1½" or "2 ½"
    const match = amount.match(/^(\d+)\s*([½¼¾⅓⅔⅛])?$/)
    if (match) {
      num = Number(match[1]) + (match[2] ? fractions[match[2]] ?? 0 : 0)
    }
  }

  if (num === null) return amount // Can't scale non-numeric amounts

  const scaled = num * factor

  // Pretty-print common fractions
  const r = (v: number) => Math.round(v * 8) / 8 // round to nearest ⅛

  const rounded = r(scaled)
  const whole = Math.floor(rounded)
  const frac = rounded - whole

  const fracMap: Record<number, string> = {
    0.125: '⅛', 0.25: '¼', 0.375: '⅜', 0.5: '½',
    0.625: '⅝', 0.75: '¾', 0.875: '⅞',
  }

  if (whole === 0) return fracMap[frac] ?? rounded.toFixed(1).replace(/\.0$/, '')
  if (frac === 0) return String(whole)
  return `${whole}${fracMap[frac] ?? `+${frac.toFixed(2)}`}`
}

export default function ServingAdjuster({ recipe }: { recipe: Recipe }) {
  const [servings, setServings] = useState(recipe.servings)
  const factor = servings / recipe.servings

  return (
    <div className="space-y-6">
      {/* Serving adjuster control */}
      <div className="flex items-center gap-4 bg-zinc-50 rounded-2xl p-4">
        <span className="text-sm font-medium text-zinc-600">Servings</span>
        <div className="flex items-center gap-3 ml-auto">
          <button
            onClick={() => setServings(s => Math.max(1, s - 1))}
            disabled={servings <= 1}
            className="w-8 h-8 rounded-full border-2 border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-400 disabled:opacity-30 transition-colors font-bold text-lg leading-none"
          >
            −
          </button>
          <span className="w-8 text-center font-bold text-zinc-900 text-lg tabular-nums">
            {servings}
          </span>
          <button
            onClick={() => setServings(s => Math.min(100, s + 1))}
            className="w-8 h-8 rounded-full border-2 border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-400 transition-colors font-bold text-lg leading-none"
          >
            +
          </button>
        </div>
        {servings !== recipe.servings && (
          <button
            onClick={() => setServings(recipe.servings)}
            className="text-xs text-rose-500 hover:text-rose-700 font-medium transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {/* Scaled ingredient list */}
      <ul className="space-y-3">
        {recipe.ingredients.map((ing, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-rose-400 mt-2" />
            <span className="text-zinc-800">
              {ing.amount && (
                <strong className={factor !== 1 ? 'text-rose-600' : ''}>
                  {scaleAmount(ing.amount, factor)}{' '}
                </strong>
              )}
              {ing.unit && <span>{ing.unit} </span>}
              <span>{ing.item}</span>
              {ing.notes && <span className="text-zinc-400 italic"> — {ing.notes}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
