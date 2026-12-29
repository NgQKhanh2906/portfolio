import React from "react";
import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetailLoading() {
  return (
    <div aria-busy="true" aria-label="Đang tải chi tiết dự án" className="py-12 md:py-20">
      <Container>
        {/* Header Skeleton */}
        <div className="border-b border-border pb-10 mb-10 space-y-5">
          <Skeleton className="h-4 w-36" />
          <div className="flex items-center justify-between gap-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="h-11 w-2/3 max-w-xl" />
          <div className="space-y-2 max-w-3xl">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 rounded-lg border border-border bg-surface p-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-16" />
            </div>
            <div className="flex gap-3">
              <Skeleton className="h-9 w-28" />
              <Skeleton className="h-9 w-28" />
            </div>
          </div>
        </div>

        {/* 2-Column Case Study Layout Skeleton */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="xl:col-span-8 space-y-8">
            <Skeleton className="xl:hidden h-12 w-full rounded-lg" />
            {[0, 1, 2].map((section) => (
              <div key={section} className="space-y-3">
                <Skeleton className="h-7 w-64" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            ))}
          </div>

          <aside className="hidden xl:block xl:col-span-4 space-y-3 rounded-lg border border-border bg-surface p-5">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </aside>
        </div>
      </Container>
    </div>
  );
}
