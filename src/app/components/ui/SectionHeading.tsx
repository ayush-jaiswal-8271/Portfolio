import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
        {title}
      </h2>
      {subtitle && <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">{subtitle}</p>}
    </div>
  );
};
