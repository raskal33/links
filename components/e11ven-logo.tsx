export function E11venLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center font-display font-normal uppercase tracking-[0.04em] text-white ${className}`}
      aria-label="E11VEN"
    >
      <span>E</span>
      <span
        className="mx-[0.06em] inline-flex items-center gap-[0.14em] self-center"
        aria-hidden
      >
        <span className="h-[0.88em] w-[0.13em] min-w-[4px] shrink-0 rounded-[1px] bg-[#ADFF2F]" />
        <span className="h-[0.88em] w-[0.13em] min-w-[4px] shrink-0 rounded-[1px] bg-[#ADFF2F]" />
      </span>
      <span>VEN</span>
    </span>
  );
}
