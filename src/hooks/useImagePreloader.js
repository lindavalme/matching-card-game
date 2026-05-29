import { useState, useEffect, useMemo } from 'react'

export default function useImagePreloader(urls) {
  const imageUrls = useMemo(
    () => [...new Set((urls ?? []).filter(u => typeof u === 'string' && u.startsWith('http')))],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [urls]
  )

  const [loaded, setLoaded] = useState(0)

  useEffect(() => {
    if (imageUrls.length === 0) return
    setLoaded(0)
    const imgs = imageUrls.map(url => {
      const img = new Image()
      const done = () => setLoaded(n => n + 1)
      img.onload = done
      img.onerror = done
      img.src = url
      return img
    })
    return () => imgs.forEach(img => { img.onload = null; img.onerror = null })
  }, [imageUrls])

  const total = imageUrls.length
  return {
    isLoading: total > 0 && loaded < total,
    isReady:   total === 0 || loaded >= total,
    loaded,
    total,
  }
}
