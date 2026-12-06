import type { Metadata } from "next";
import WorkshopResources from "./WorkshopResources";
import HomeNav from "../_home/HomeNav";
import { Footer } from "../_home/Sections";
import "../_home/home.css";

export const metadata: Metadata = {
  title: "SOR7ED Workshop — practical tools and guides",
  description: "Practical tools and guides for brains that work differently. Explore at your own pace.",
  alternates: { canonical: "https://www.sor7ed.com/workshop" },
};

export default function WorkshopPage() {
  return (
    <div className="s7" id="top">
      <a className="s7-skip" href="#workshop-main">Skip to content</a>
      <HomeNav innerPage />
      <main id="workshop-main">
        <section className="s7-wrap s7-about-intro" aria-labelledby="workshop-heading">
          <p className="s7-eyebrow">SOR7ED Workshop</p>
          <h1 className="s7-h1" id="workshop-heading">Practical help.<br />At your pace.</h1>
          <p className="s7-lede">Tools and plain-language guides for everyday life. Start with what helps you today.</p>
        </section>
        <section className="s7-wrap s7-hub-video" aria-label="Watch how SOR7ED helps">
          <div className="s7-hub-explainer">
            <video controls muted playsInline preload="none" width={1920} height={1080}
              poster="/media/planet-sorted-explainer-poster.jpg" aria-label="How SOR7ED helps">
              <source src="/media/planet-sorted-explainer.mp4" type="video/mp4" />
              <a href="/media/planet-sorted-explainer.mp4">Watch the SOR7ED explainer</a>
            </video>
            <p>28 seconds. Play when you’re ready. Sound optional.</p>
          </div>
        </section>
        <section className="s7-section s7-section--yellow" aria-label="Guides and tools">
          <WorkshopResources />
        </section>
      </main>
      <Footer />
    </div>
  );
}
