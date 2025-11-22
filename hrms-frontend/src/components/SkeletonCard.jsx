export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg p-4 animate-pulse">
      <div className="h-4 bg-slate-200 rounded w-3/4 mb-3"></div>
      <div className="h-3 bg-slate-200 rounded w-1/2 mb-2"></div>
      <div className="h-3 bg-slate-200 rounded w-1/3"></div>
    </div>
  )
}
