import styles from "./BrandLogo.module.css";

/** The supplied SOR7ED wordmark, including the tangle inside the O. */
export function BrandLogo() {
  return (
    <picture style={{ display: "contents" }}>
      <source media="(prefers-reduced-motion: reduce)" srcSet="/static/sor7ed-logo-white.png" />
    <img
      className={styles.wordmark}
      src="/static/sor7ed-logo-animated.svg"
      alt="SOR7ED"
      width={1832}
      height={430}
    />
    </picture>
  );
}
