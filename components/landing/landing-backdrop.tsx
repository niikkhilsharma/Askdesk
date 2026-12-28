/** Shared wash, blobs, and grid behind the marketing nav and hero. */
export function LandingBackdrop() {
  return (
    <div
      aria-hidden
      className="landing-theme pointer-events-none absolute inset-x-0 -top-20 bottom-0 overflow-hidden bg-background"
    >
      <div className="landing-hero-wash absolute inset-0" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="landing-blob landing-blob-primary" />
        <div className="landing-blob landing-blob-secondary" />
        <div className="landing-blob landing-blob-blue" />
        <div className="landing-blob landing-blob-purple" />
        <div className="landing-blob landing-blob-primary-soft" />
        <div className="landing-blob landing-blob-amber" />
      </div>
      <div className="landing-grid absolute inset-0" />
    </div>
  )
}
