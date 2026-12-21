import { useEffect, useState } from 'react'
import { apiFoodToIngredient, type UsdaFood } from '../domain/apiFoodToIngredient'
import type { Ingredient } from '../data/types'

/* ==========================================================================
   Debounced search against the USDA proxy (/api/usda-search).
   Returns Ingredient[] already mapped through apiFoodToIngredient.
   ========================================================================== */

export interface FoodSearchState {
  results: Ingredient[]
  loading: boolean
  error: string | null
}

export function useFoodSearch(query: string): FoodSearchState {
  const [results, setResults] = useState<Ingredient[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) {
      setResults([])
      setLoading(false)
      setError(null)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setError(null)

    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/usda-search?query=${encodeURIComponent(q)}`,
          { signal: controller.signal },
        )
        if (!res.ok) {
          setError('Could not reach the food database.')
          setResults([])
          setLoading(false)
          return
        }
        const data = (await res.json()) as { foods?: UsdaFood[] }
        const foods = data.foods ?? []
        setResults(foods.map(apiFoodToIngredient))
      } catch (e) {
        if ((e as Error).name === 'AbortError') return
        setError('Could not reach the food database.')
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return { results, loading, error }
}
