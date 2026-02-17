"use client";

interface SectionCardProps {
  icon?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}

export function SectionCard({ icon, title, subtitle, children, accent, className = "" }: SectionCardProps) {
  return (
    <section
      className={`page-section rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10 ${accent ? "corp-card-accent" : ""} ${className}`}
    >
      <div className="section-header">
        {icon && <span className="section-header-icon">{icon}</span>}
        <div>
          <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-slate-400 text-sm">{subtitle}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}
