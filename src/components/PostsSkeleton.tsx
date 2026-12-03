import { Skeleton } from "@heroui/react";

export default function PostsSkeleton() {
     const bone = "animate-shimmer rounded-lg bg-neutral-200/90 dark:bg-neutral-800/90";
  return (
    <div className=" w-3xl mx-auto mt-2.5">  
     <div className=" space-y-5 p-3 rounded-3xl border border-slate-100 bg-white shadow-sm mb-2">
          <Skeleton className={`h-32 ${bone}`} />
          <div className="space-y-3">
            <Skeleton  className={`h-3 w-3/5 ${bone}`} />
            <Skeleton className={`h-3 w-4/5 ${bone}`} />
            <Skeleton className={`h-3 w-2/5 ${bone}`} />
          </div>
        </div>
              <div className=" space-y-5 p-3 rounded-3xl border border-slate-100 bg-white shadow-sm mb-2">
          <Skeleton className={`h-32 ${bone}`} />
          <div className="space-y-3">
            <Skeleton className={`h-3 w-3/5 ${bone}`} />
            <Skeleton className={`h-3 w-4/5 ${bone}`} />
            <Skeleton className={`h-3 w-2/5 ${bone}`} />
          </div>
        </div>
              <div className=" space-y-5 p-3 rounded-3xl border border-slate-100 bg-white shadow-sm mb-2">
          <Skeleton className={`h-32 ${bone}`} />
          <div className="space-y-3">
            <Skeleton className={`h-3 w-3/5 ${bone}`} />
            <Skeleton  className={`h-3 w-4/5 ${bone}`} />
            <Skeleton className={`h-3 w-2/5 ${bone}`} />
          </div>
        </div>
      
    </div>
  )
}

