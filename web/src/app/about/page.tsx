import type { Metadata } from "next";
import HomeNav from "../_home/HomeNav";
import { Footer } from "../_home/Sections";
import "../_home/home.css";

export const metadata: Metadata = {
  title: "About SOR7ED — Our company and vision",
  description:
    "Why SOR7ED exists: practical support for everyday life, and a simpler way to keep useful things close.",
  alternates: { canonical: "https://www.sor7ed.com/about" },
};

export default function AboutPage() {
  return (
    <div className="s7" id="top">
      <a className="s7-skip" href="#about-main">Skip to content</a>
      <HomeNav innerPage />
      <main id="about-main">
        <section className="s7-wrap s7-about-intro" id="vision" aria-labelledby="about-heading">
          <p className="s7-eyebrow">About SOR7ED</p>
          <h1 className="s7-h1" id="about-heading">Useful things.<br />Less friction.</h1>
          <p className="s7-lede">
            SOR7ED brings our products and your member account together in one
            place. We make practical tools and ways to keep useful information
            close, so it’s easier to return to what helps.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
