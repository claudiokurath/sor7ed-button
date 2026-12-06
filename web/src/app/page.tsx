import type { Metadata } from "next";
import FeaturedQuizzes from "./_home/FeaturedQuizzes";
import HubNavigationCards from "./_home/HubNavigationCards";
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
 * full-screen mission and values → quizzes on white → Workshop/Links on yellow → footer.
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
                Make life
                <em>a little easier.</em>
              </h1>
              <p className="s7-lede">
                Practical support for brains that work differently. Clear tools, useful information and less pressure in everyday life.
              </p>
              <div className="s7-values-grid" id="about">
                <div><h2>No shame.</h2><p>Getting stuck does not make you lazy or a failure. You deserve useful help, without a lecture.</p></div>
                <div><h2>Make it easier.</h2><p>Clear information, practical tools and one manageable next step.</p></div>
                <div><h2>Your pace.</h2><p>Take what helps, leave what does not, and come back when you are ready.</p></div>
              </div>
              <a className="s7-hero-about-link" href="/about">About SOR7ED <span aria-hidden="true">→</span></a>

            </div>
          </section>

          <div className="s7-band--white s7-quiz-band">
            <FeaturedQuizzes />
          </div>

          <section className="s7-hub-band s7-band--yellow" aria-label="Workshop and Links">
            <div className="s7-wrap">
              <HubNavigationCards />
            </div>
          </section>


        </main>

        <Footer />
      </div>
 );
}
