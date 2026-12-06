interface BrandLogoProps {
  className?: string
}

/** The owner's exact white wordmark and yellow O, retaining the supplied colours. */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  return <img src="/images/sor7ed-logo-white.png" alt="SOR7ED" width={1832} height={430} className={`sorted-brand-logo ${className}`} />
}
