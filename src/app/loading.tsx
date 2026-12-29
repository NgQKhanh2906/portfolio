import React from "react";
import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div aria-busy="true" aria-label="Đang tải nội dung trang chủ" className="flex flex-col">
      {/* Hero Skeleton */}
      <section className="py-8 sm:py-10 lg:py-12 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center bg-bg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start space-y-4">
              <Skeleton className="h-7 w-72 rounded-full" />
              <Skeleton className="h-12 w-4/5 max-w-md rounded-lg" />
              <Skeleton className="h-6 w-full max-w-xl" />
              <div className="space-y-2 w-full max-w-xl">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-5 w-20" />
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Skeleton className="h-11 w-36 rounded-full" />
                <Skeleton className="h-11 w-40 rounded-full" />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <Skeleton className="h-9 w-20 rounded-full" />
                <Skeleton className="h-9 w-20 rounded-full" />
                <Skeleton className="h-9 w-20 rounded-full" />
                <Skeleton className="h-9 w-20 rounded-full" />
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Skeleton className="w-full max-w-[230px] sm:max-w-[310px] lg:max-w-[370px] aspect-[4/5] rounded-[24px]" />
            </div>
          </div>

          <div className="mt-9 pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <Skeleton className="h-4 w-36" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-8 w-16 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-16 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
              <Skeleton className="h-8 w-16 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
          </div>
        </Container>
      </section>

      {/* Deep Canopy About Skeleton */}
      <section className="py-20 md:py-28 border-y border-canopy-border bg-canopy-bg">
        <Container>
          <div className="mb-8 md:mb-10 space-y-2.5">
            <Skeleton className="h-4 w-24 opacity-30" />
            <Skeleton className="h-10 w-56 opacity-30" />
            <Skeleton className="h-4 w-80 max-w-full opacity-25" />
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <Skeleton className="h-7 w-4/5 opacity-30" />
              <Skeleton className="h-4 w-full opacity-25" />
              <Skeleton className="h-4 w-full opacity-25" />
              <Skeleton className="h-4 w-3/4 opacity-25" />
              <Skeleton className="h-11 w-52 rounded-full opacity-35 mt-2" />
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-canopy-border border border-canopy-border rounded-xl overflow-hidden">
              <div className="bg-canopy-surface p-6"><Skeleton className="h-28 w-full opacity-25" /></div>
              <div className="bg-canopy-surface p-6"><Skeleton className="h-28 w-full opacity-25" /></div>
              <div className="bg-canopy-surface p-6"><Skeleton className="h-28 w-full opacity-25" /></div>
              <div className="bg-canopy-surface p-6"><Skeleton className="h-28 w-full opacity-25" /></div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
