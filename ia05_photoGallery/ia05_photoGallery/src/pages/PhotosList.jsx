import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchPhotos } from '../api/picsum'
import PhotoCard from '../components/PhotoCard'
import Loader from '../components/Loader'

const PAGE_SIZE = 30

export default function PhotosList() {
  const [photos, setPhotos] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [hasMore, setHasMore] = useState(true)

  const sentinelRef = useRef(null)

  const loadPage = useCallback(async () => {
    if (loading || !hasMore) return
    try {
      setLoading(true)
      setError(null)
      const data = await fetchPhotos(page, PAGE_SIZE)
      setPhotos(prev => [...prev, ...data])
      // If fewer than PAGE_SIZE returned, assume no more pages
      if (!data || data.length < PAGE_SIZE) setHasMore(false)
    } catch (err) {
      setError(err.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }, [page, loading, hasMore])

  useEffect(() => {
    loadPage()
  }, [page])

  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => {
      const first = entries[0]
      if (first.isIntersecting && !loading && hasMore) {
        setPage(p => p + 1)
      }
    }, { rootMargin: '200px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [loading, hasMore])

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Photos</h1>

      {error && (
        <div className="mb-4 rounded bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-sm">
          {error}
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {photos.map(p => (
          <PhotoCard key={`${p.id}-${p.author}`} photo={p} />
        ))}
      </section>

      {loading && <Loader label="Loading more photos..." />}

      <div ref={sentinelRef} className="h-px" />

      {!hasMore && (
        <p className="text-center text-sm text-gray-500 py-6">End of list</p>
      )}
    </div>
  )
}
