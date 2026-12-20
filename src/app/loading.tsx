export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 space-y-10" aria-busy="true" aria-label="Loading page">
      <div className="space-y-4">
        <div className="skeleton-block h-4 w-28 rounded" />
        <div className="skeleton-block h-12 w-full max-w-xl rounded-lg" />
        <div className="skeleton-block h-5 w-full max-w-md rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="skeleton-block h-64 rounded-xl" />
        <div className="skeleton-block h-64 rounded-xl" />
        <div className="skeleton-block h-64 rounded-xl" />
      </div>
    </div>
  );
}
