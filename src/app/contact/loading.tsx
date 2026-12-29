import React from "react";
import { Container } from "@/components/layout/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function ContactLoading() {
  return (
    <section aria-busy="true" aria-label="Đang tải trang liên hệ" className="py-12 md:py-20">
      <Container>
        {/* Section Heading Skeleton */}
        <div className="mb-8 md:mb-12 space-y-2.5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-72 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-12 items-start">
          {/* Form Column (7 cols) */}
          <div className="md:col-span-7 rounded-xl border border-border bg-surface p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-7 w-52" />
              </div>
              <Skeleton className="hidden sm:block h-6 w-24" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-11 w-full rounded-lg" />
              </div>
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-11 w-full rounded-lg" />
            </div>

            <div className="space-y-2">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-32 w-full rounded-lg" />
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between gap-4">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-11 w-36 rounded-md" />
            </div>
          </div>

          {/* Channels Column (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6 space-y-4">
              <Skeleton className="h-6 w-52 rounded-sm" />
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-16 w-full rounded-xl" />
              <Skeleton className="h-11 w-full rounded-md" />
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 space-y-3">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-11 w-full rounded-lg" />
              <Skeleton className="h-11 w-full rounded-lg" />
              <Skeleton className="h-11 w-full rounded-lg" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
