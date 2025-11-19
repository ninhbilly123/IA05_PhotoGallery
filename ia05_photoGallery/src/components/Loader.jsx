export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-2 text-gray-600 py-6" role="status" aria-live="polite">
      <span className="inline-block w-5 h-5 border-2 border-gray-300 border-t-gray-700 rounded-full animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  )
}
