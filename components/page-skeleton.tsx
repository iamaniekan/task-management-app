import { Skeleton } from "@/components/ui/skeleton"

export function PageSkeleton() {
  return (
    <div className="p-6 space-y-6">
      {/* Header skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-48 bg-[#1a1a1a]" />
        <Skeleton className="h-4 w-96 bg-[#1a1a1a]" />
      </div>

      {/* Content skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-32 w-full bg-[#1a1a1a]" />
            <Skeleton className="h-4 w-3/4 bg-[#1a1a1a]" />
            <Skeleton className="h-4 w-1/2 bg-[#1a1a1a]" />
          </div>
        ))}
      </div>
    </div>
  )
}
