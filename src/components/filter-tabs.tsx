"use client";

/** Filter row that scrolls sideways when it doesn't fit. */
export function FilterTabs<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-5 flex overflow-x-auto px-5 md:-mx-10 md:px-10 lg:mx-0 lg:px-0">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className="group relative flex min-h-11 shrink-0 items-center font-sans text-sm font-medium text-slate transition-colors hover:text-royal aria-pressed:text-royal"
        >
          <span className="border-l border-hairline px-4.5 py-1 group-first:border-l-0 group-first:pl-0 group-last:pr-0">{option}</span>
        </button>
      ))}
    </div>
  );
}
