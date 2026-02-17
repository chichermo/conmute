"use client";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "card" | "circle" | "rect";
}

export function Skeleton({ className = "", variant = "rect" }: SkeletonProps) {
  const base = "animate-pulse rounded bg-slate-700";
  const variants = {
    text: "h-4",
    card: "h-32",
    circle: "h-10 w-10 rounded-full",
    rect: "h-20",
  };
  return <div className={`${base} ${variants[variant]} ${className}`} aria-hidden />;
}

export function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <Skeleton variant="text" className="mb-3 h-5 w-3/4" />
      <Skeleton variant="text" className="mb-2 h-4 w-full" />
      <Skeleton variant="text" className="h-4 w-1/2" />
    </div>
  );
}

export function SkeletonTrainForm() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-10">
      <Skeleton variant="text" className="mb-6 h-6 w-40" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Skeleton variant="rect" className="h-12" />
        <Skeleton variant="rect" className="h-12" />
      </div>
      <Skeleton variant="rect" className="mt-4 h-12 w-full rounded-xl" />
    </section>
  );
}
