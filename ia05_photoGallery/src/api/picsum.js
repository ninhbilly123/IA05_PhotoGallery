const API_BASE = 'https://picsum.photos/v2'

export async function fetchPhotos(page = 1, limit = 30) {
  const url = `${API_BASE}/list?page=${page}&limit=${limit}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to fetch photos: ${res.status}`)
  const data = await res.json()
  return data
}

export async function fetchPhotoById(id) {
  const url = `https://picsum.photos/id/${id}/info`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Photo ${id} not found`)
  const data = await res.json()
  return data
}

export function getThumbUrl(id, width = 300, height = 200) {
  return `https://picsum.photos/id/${id}/${width}/${height}`
}

export function getSizedUrl(id, width = 1200, height = 800) {
  return `https://picsum.photos/id/${id}/${width}/${height}`
}
