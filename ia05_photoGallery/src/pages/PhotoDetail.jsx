import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { fetchPhotoById, getSizedUrl } from '../api/picsum'
import Loader from '../components/Loader'

export default function PhotoDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [photo, setPhoto] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchPhotoById(id)
        if (active) setPhoto(data)
      } catch (e) {
        setError(e.message || 'Failed to load photo')
      } finally {
        if (active) setLoading(false)
      }
    }
    run()
    return () => { active = false }
  }, [id])

  if (loading) return <Loader label="Loading photo..." />
  if (error) return (
    <div className="space-y-4">
      <div className="rounded bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-sm">
        {error}
      </div>
      <button onClick={() => navigate(-1)} className="text-sm underline">Go Back</button>
    </div>
  )

  if (!photo) return null

  const title = `Photo #${photo.id}`
  const description = 'No description available.'

  return (
    <div className="space-y-6">
      <nav className="text-sm text-gray-600">
        <Link to="/photos" className="hover:underline">Photos</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <img
            src={getSizedUrl(photo.id, 1200, 800)}
            alt={`${title} by ${photo.author}`}
            className="w-full rounded-lg border border-gray-200 object-contain"
          />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <div>
            <p className="text-sm text-gray-600">Author</p>
            <p className="text-base text-gray-900">{photo.author}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Description</p>
            <p className="text-gray-800">{description}</p>
          </div>
          <div className="pt-2">
            <a
              href={photo.url}
              target="_blank"
              rel="noreferrer"
              className="text-sm inline-flex items-center gap-1 text-blue-600 hover:text-blue-700"
            >
              View on Lorem Picsum ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
