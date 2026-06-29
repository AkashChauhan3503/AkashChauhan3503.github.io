/**
 * Fixed, decorative background: a faint grid plus two soft gradient orbs.
 * Server component (no interactivity) sitting behind all content.
 */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {/* Faint grid, fading out toward the bottom */}
      <div className="absolute inset-0 bg-grid-faint bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,#000_0%,#000_30%,transparent_85%)]" />

      {/* Gradient orbs */}
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent-blue/[0.10] blur-[120px]" />
      <div className="absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-accent-purple/[0.10] blur-[120px]" />
      <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-accent-cyan/[0.06] blur-[120px]" />

      {/* Vignette to keep edges grounded */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(3,7,18,0.7))]" />
    </div>
  );
}
