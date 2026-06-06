'use client'

import { useState } from 'react'
import { Recipe } from '@/types'
import { formatTime, getDifficultyColor } from '@/lib/utils'

export default function CookingMode({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)

  if (!open) {
    return (
      <button
        onClick={() => { setOpen(true); setStep(0) }}
        className="flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-full font-medium hover:bg-zinc-700 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Cooking Mode
      </button>
    )
  }

  const current = recipe.instructions[step]
  const total = recipe.instructions.length

  return (
    <div className="cooking-mode">
      <button
        onClick={() => setOpen(false)}
        className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
        aria-label="Close cooking mode"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="max-w-2xl w-full text-center">
        <p className="text-zinc-400 text-sm font-medium uppercase tracking-widest mb-2">
          {recipe.name}
        </p>
        <p className="text-zinc-500 text-sm mb-12">
          Step {step + 1} of {total}
        </p>

        <div className="w-full bg-zinc-800 rounded-full h-1 mb-12">
          <div
            className="bg-rose-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / total) * 100}%` }}
          />
        </div>

        <p className="text-2xl md:text-3xl text-white font-display leading-snug mb-6">
          {current.instruction}
        </p>

        {current.tip && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-6 py-4 mb-10">
            <p className="text-amber-300 text-sm">
              <span className="font-semibold">Tip: </span>{current.tip}
            </p>
          </div>
        )}

        <div className="flex items-center justify-center gap-6 mt-8">
          <button
            onClick={() => setStep(s => Math.max(0, s - 1))}
            disabled={step === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white disabled:opacity-30 hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>
          {step < total - 1 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-semibold transition-colors"
            >
              Next step
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition-colors"
            >
              Done!
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export function DifficultyBadge({ difficulty }: { difficulty: Recipe['difficulty'] }) {
  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${getDifficultyColor(difficulty)}`}>
      {difficulty}
    </span>
  )
}

export function TimeStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-zinc-400 uppercase tracking-wide font-medium">{label}</span>
      <span className="text-lg font-semibold text-zinc-900">{value}</span>
    </div>
  )
}
