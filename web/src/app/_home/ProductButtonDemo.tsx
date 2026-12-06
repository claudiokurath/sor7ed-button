/** Branded navigation to the Links product page, not a save or demo action. */
export default function ProductButtonDemo() {
  return (
    <a className="s7-links-product-button" href="/links">
      <span>Visit Links page</span>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#FFBA2E" />
        <path d="m9 16 5 5 9-10" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
