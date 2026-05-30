import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient.js'

const BUCKET = 'card-faces'
const cache = new Map()

export default function useDynamicThemeCards(theme) {
  const folder = theme?.folder
  const staticCards = theme?.cards ?? []

  const [cards, setCards] = useState(folder && cache.has(folder) ? cache.get(folder) : null)
  const [isLoading, setIsLoading] = useState(Boolean(folder && !cache.has(folder)))

  useEffect(() => {
    if (!folder) return
    if (cache.has(folder)) {
      setCards(cache.get(folder))
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    supabase.storage
      .from(BUCKET)
      .list(folder, { sortBy: { column: 'name', order: 'asc' } })
      .then(({ data, error }) => {
        if (error || !data) {
          console.error(`[useDynamicThemeCards] Failed to list ${folder}:`, error)
          setIsLoading(false)
          return
        }
        const urls = data
          .filter(f => f.name && !f.name.startsWith('.'))
          .map(f => supabase.storage.from(BUCKET).getPublicUrl(`${folder}/${f.name}`).data.publicUrl)
        cache.set(folder, urls)
        setCards(urls)
        setIsLoading(false)
      })
      .catch(err => {
        console.error(`[useDynamicThemeCards] Unexpected error for ${folder}:`, err)
        setIsLoading(false)
      })
  }, [folder])

  return {
    cards: (cards !== null && cards.length > 0) ? cards : staticCards,
    isLoading,
  }
}
