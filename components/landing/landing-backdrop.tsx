/** Shared wash and grid behind the marketing nav and hero. */
export function LandingBackdrop() {
  return (
    <div
      aria-hidden
      className="landing-theme pointer-events-none absolute inset-x-0 -top-20 bottom-0 overflow-hidden bg-background"
    >
      <div className="landing-wash-lavender absolute inset-0" />
      <div className="landing-wash-warm absolute inset-0" />
      <div className="landing-grid absolute inset-0" />
    </div>
  )
}
