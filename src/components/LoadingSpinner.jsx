export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6">
      {/* Minimalist spinning ring */}
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-neutral-800" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-sbb-red animate-spin" />
      </div>

      {/* Shimmer rows preview */}
      <div className="w-full max-w-3xl space-y-3 px-4">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-12 rounded-lg shimmer"
            style={{ opacity: 1 - i * 0.12 }}
          />
        ))}
      </div>

      <p className="text-neutral-600 text-sm">Fetching live data…</p>
    </div>
  )
}
