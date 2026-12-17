/**
 * Hero background video section for AAA Global Foods.
 *
 * The video plays as a full-coverage background behind the hero copy.
 * A dark overlay beneath the copy maintains text readability.
 * Hero content is positioned over the video, left-aligned.
 *
 * PlaysInline + muted + loop + autoPlay for seamless autoplay.
 * Accessibility: aria-hidden=true hides the animation from screen readers;
 * the hero copy remains the persistent meaningful content.
 */
export function HeroGlobe({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        position: 'relative',
        overflow: 'hidden',
        height: '100%',
        width: '100%',
      }}
    >
      {/* Video covers the entire hero section edge-to-edge */}
      <video
        playsInline
        muted
        loop
        autoPlay
        poster="/hero/global-trade-orbits.gif"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      >
        <source src="/hero/hero-couture.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay for text readability over video */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(10, 26, 43, 0.4) 0%, rgba(10, 26, 43, 0.2) 100%)',
        zIndex: 1,
      }} />

      {/* Hero content over video, left-aligned with 6% padding */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: 'calc(100% - 12%)',
          padding: 'var(--space-6)',
        }}
      >
        {/* Content placed here will slot into the existing hero__inner from page.tsx */}
      </div>
    </div>
  );
}