interface BrandLogoProps {
  className?: string
}

/** The owner's exact white wordmark and yellow O, retaining the supplied colours. */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  return <picture style={{ display: 'contents' }}>
    <source media="(prefers-reduced-motion: reduce)" srcSet="/images/sor7ed-logo-white.png" />
    <img src="/images/sor7ed-logo-animated.svg" alt="SOR7ED" width={1832} height={430} className={`sorted-brand-logo ${className}`} />
  </picture>
}
