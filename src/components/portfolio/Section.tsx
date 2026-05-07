import { ReactNode } from "react";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
  className?: string;
}

const Section = ({ id, eyebrow, title, description, children, className = "" }: SectionProps) => (
  <section id={id} className={`py-16 sm:py-20 md:py-28 ${className}`}>
    <div className="container">
      <div className="max-w-2xl mb-10 sm:mb-14">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary">
          {eyebrow}
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">{title}</h2>
        {description && (
          <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

export default Section;
