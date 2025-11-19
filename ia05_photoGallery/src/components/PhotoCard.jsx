import { Link } from 'react-router-dom'
import { getThumbUrl } from '../api/picsum'

export default function PhotoCard({ photo }) {
  const { id, author } = photo
  return (
    <article className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100">
      <Link to={`/photos/${id}`} className="block group">
        <img
          src={getThumbUrl(id, 600, 400)}
          alt={`Photo #${id} by ${author}`}
          className="w-full h-48 object-cover group-hover:opacity-95 transition"
          loading="lazy"
        />
        <div className="p-3">
          <h3 className="text-sm font-medium text-gray-900 truncate">{author}</h3>
          <p className="text-xs text-gray-500">Photo #{id}</p>
        </div>
      </Link>
    </article>
  )
}
