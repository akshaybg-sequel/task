// Grey placeholder shaped like a TaskCard, shown while tasks load.
function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl bg-white p-5" aria-hidden="true">
      <div className="flex justify-between">
        <div className="h-3 w-24 rounded bg-canvas" />
        <div className="h-5 w-16 rounded-full bg-canvas" />
      </div>
      <div className="mt-4 h-4 w-3/4 rounded bg-canvas" />
      <div className="mt-5 flex items-center gap-2">
        <div className="h-7 w-7 rounded-full bg-canvas" />
        <div className="h-3 w-20 rounded bg-canvas" />
      </div>
    </div>
  )
}

export default SkeletonCard
