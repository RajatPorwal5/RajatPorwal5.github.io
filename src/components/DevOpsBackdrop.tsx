export function DevOpsBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-accent/[0.04] blur-3xl" />
      <div className="absolute -left-24 bottom-1/4 h-80 w-80 rounded-full bg-violet/[0.04] blur-3xl" />
    </div>
  );
}
