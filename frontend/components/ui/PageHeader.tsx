"use client";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 text-slate-300 leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
    </header>
  );
}
