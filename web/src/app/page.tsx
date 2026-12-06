import type { Metadata } from "next";
import FeaturedQuizzes from "./_home/FeaturedQuizzes";
import ProductButtonDemo from "./_home/ProductButtonDemo";
import HomeNav from "./_home/HomeNav";
import { Footer } from "./_home/Sections";
import "./_home/home.css";

export const metadata: Metadata = {
 title: "SOR7ED — practical help, without shame",
 description: "Practical support for brains that work differently, without judgement or shame. Find help, keep something useful and return to your saved resources.",
 alternates: { canonical: "https://www.sor7ed.com" },
 openGraph: {
  type: "website",
  url: "https://www.sor7ed.com",
  siteName: "SOR7ED",
  title: "SOR7ED — Live your life the SOR7ED way.",
  description: "Find help. Keep something useful. Return to your saved resources.",
  images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SOR7ED — your links, tools and member hub." }],
 },
 twitter: {
  card: "summary_large_image",
  title: "SOR7ED — Live your life the SOR7ED way.",
  description: "Find help. Keep something useful. Return to your saved resources.",
  images: ["/opengraph-image"],
 },
};

/*
 * Hub order (owner update, 6 December 2026):
 * mission → optional quizzes → Workshop → Links → About → footer.
 * Copy describes only what is live. Availability is not end-to-end delivery:
 * never imply that signing in or requesting confirms arrival in WhatsApp.
 */
export default function HomePage() {
 return (
      <div className="s7 s7--hub" id="top">
        <a className="s7-skip" href="#main">Skip to main content</a>
        <HomeNav />

        <main id="main">
          <section className="s7-wrap s7-hero" aria-labelledby="hero-title">
            <div className="s7-hero-copy">
              <p className="s7-eyebrow">Live your life the SOR7ED way.</p>
              <h1 id="hero-title" className="s7-h1">
                Practical support for brains that
                <em>work differently.</em>
              </h1>
              <p className="s7-lede">
                No judgement. No shame. Help that fits how your mind actually works — at your pace.
              </p>

            </div>
          </section>

          <div className="s7-band--charcoal">
            <FeaturedQuizzes />
          </div>

          <section className="s7-hub-band s7-band--grey" id="workshop" aria-labelledby="workshop-heading">
            <div className="s7-wrap">
              <p className="s7-eyebrow">Guides and tools</p>
              <h2 className="s7-h2" id="workshop-heading">SOR7ED Workshop</h2>
              <p className="s7-lede">Understand what’s going on. Find a practical next step. Explore guides and tools at your own pace.</p>
              <a className="s7-btn s7-btn--primary" href="/workshop">Open the Workshop <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section className="s7-hub-band s7-band--yellow" id="links" aria-labelledby="links-heading">
            <div className="s7-wrap">
              <p className="s7-eyebrow">Keep something useful</p>
              <h2 className="s7-h2" id="links-heading">SOR7ED Links</h2>
              <p className="s7-lede">Keep useful articles, videos and web pages in your WhatsApp thread. Ready when you want to come back to them.</p>
              <ProductButtonDemo />
              <a className="s7-product-page-link" href="/links">Visit Links page <span aria-hidden="true">→</span></a>
            </div>
          </section>

          <section className="s7-hub-band s7-band--white" id="about" aria-labelledby="about-heading">
            <div className="s7-wrap">
              <p className="s7-eyebrow">About SOR7ED</p>
              <h2 className="s7-h2" id="about-heading">Make life a little easier.</h2>
              <p className="s7-lede">We build practical support for brains that work differently. Clear tools, useful information and less pressure in everyday life.</p>
              <div className="s7-values-grid">
                <div><h3>No shame.</h3><p>Getting stuck does not make you lazy or a failure. You deserve useful help, without a lecture.</p></div>
                <div><h3>Make it easier.</h3><p>Clear information, practical tools and one manageable next step.</p></div>
                <div><h3>Your pace.</h3><p>Take what helps, leave what does not, and come back when you are ready.</p></div>
              </div>
              <a className="s7-btn s7-btn--secondary" href="/about">About SOR7ED <span aria-hidden="true">→</span></a>
            </div>
          </section>

        </main>

        <Footer />
      </div>
 );
}
