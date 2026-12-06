import type { Metadata } from "next";
import FeaturedQuizzes from "./_home/FeaturedQuizzes";
import HeroScribble from "./_home/HeroScribble";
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
 * mission → explainer → optional quizzes → entrances → how it connects → values → footer.
 * Copy describes only what is live. Availability is not end-to-end delivery:
 * never imply that signing in or requesting confirms arrival in WhatsApp.
 */
const entrances = [
 {
  id: "find-help",
  label: "Find help",
  title: "Planet SOR7ED",
  body: "Explore practical guides and tool explanations on Planet SOR7ED. Public reading needs no account.",
  href: "https://www.planetsorted.com/tools",
  action: "Explore tools and guides",
  external: true,
 },
 {
  id: "keep",
  label: "Keep something useful",
  title: "SOR7ED Links",
  body: "Keep useful links in WhatsApp with SOR7ED Links for desktop Chrome, or the button on supported websites. A SOR7ED account and connected WhatsApp are required.",
  href: "/links",
  action: "See how SOR7ED Links works",
  external: false,
 },
 {
  id: "return",
  label: "Return to my resources",
  title: "My saved",
  body: "Revisit your saved links and supported resources.",
  href: "/account",
  action: "Open my saved",
  external: false,
  note: "You will be asked to sign in first if you are not already.",
 },
 {
  id: "household",
  label: "Share the load",
  title: "SOR7ED Household",
  body: "Make household responsibilities visible and find a fairer balance between two people.",
  href: "/household",
  action: "Balance the invisible work",
  external: false,
 },
] as const;

const connectSteps = [
 { n: "01", h: "Find a useful guide.", p: "Read practical guides and tool explanations on Planet SOR7ED. No account is needed to read." },
 { n: "02", h: "Request its supported resource through SOR7ED.", p: "Where a guide offers a resource, choose to keep it. The first time, sign in to your SOR7ED account and connect WhatsApp." },
 { n: "03", h: "Revisit it in WhatsApp or your saved library.", p: "SOR7ED asks WhatsApp to send it to your conversation and adds it to My saved, ready when you come back." },
];

export default function HomePage() {
 return (
      <div className="s7" id="top">
        <a className="s7-skip" href="#main">Skip to main content</a>
        <HomeNav />

        <main id="main">
          <section className="s7-wrap s7-hero" aria-labelledby="hero-title">
            <div className="s7-hero-copy">
              <HeroScribble />
              <p className="s7-eyebrow">Live your life the SOR7ED way.</p>
              <h1 id="hero-title" className="s7-h1">
                Practical support for brains that
                <em>work differently.</em>
              </h1>
              <p className="s7-lede">
                No judgement. No shame. Help that fits how your mind actually works — at your pace.
              </p>
              <div className="s7-ctas">
                <a className="s7-btn s7-btn--primary" href="#choose">Choose where to start <span className="s7-start-arrow" aria-hidden="true">↓</span></a>
                <a className="s7-demo-link" href="/about#vision">Our vision <span aria-hidden="true">→</span></a>
              </div>
            </div>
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

          <FeaturedQuizzes />

          <section id="choose" className="s7-wrap s7-hub" aria-labelledby="hub-heading">
            <p className="s7-eyebrow">The SOR7ED hub</p>
            <h2 className="s7-h2" id="hub-heading">What would help today?</h2>
            <div className="s7-hub-grid">
              {entrances.map(entrance => (
                <a key={entrance.id} className="s7-hub-card" href={entrance.href} rel={entrance.external ? "noopener" : undefined}>
                  <span className="s7-eyebrow">{entrance.label}</span>
                  <h3>{entrance.title}</h3>
                  <p>{entrance.body}</p>
                  {"note" in entrance ? <p className="s7-hub-card-note">{entrance.note}</p> : null}
                  <span className="s7-hub-link">{entrance.action} <span aria-hidden="true">{entrance.external ? "↗" : "→"}</span></span>
                </a>
              ))}
            </div>
          </section>

          <section id="how-it-connects" className="s7-section s7-section--yellow" aria-labelledby="connect-heading">
            <div className="s7-wrap">
              <p className="s7-eyebrow">How it connects</p>
              <h2 className="s7-h2" id="connect-heading">Find it. Keep it. Come back to it.</h2>
              <ol className="s7-steps">
                {connectSteps.map(step => (
                  <li key={step.n} className="s7-step">
                    <span className="s7-num">{step.n}</span>
                    <h3 className="s7-h3">{step.h}</h3>
                    <p>{step.p}</p>
                  </li>
                ))}
              </ol>
              <p className="s7-note">
                Keeping a resource needs a SOR7ED account with WhatsApp connected. Signing in does not
                confirm delivery: the save window shows whether the request was accepted or needs
                attention, delivery can take a moment, and an inactive WhatsApp conversation may need
                reopening before a message can be sent.
              </p>

            </div>
          </section>

          <section id="values" className="s7-wrap s7-hub" aria-labelledby="values-heading">
            <p className="s7-eyebrow">What we stand for</p>
            <h2 className="s7-h2" id="values-heading">More support. Less pressure.</h2>
            <div className="s7-hub-grid">
              <div className="s7-hub-card"><h3>No shame.</h3><p>Getting stuck does not make you lazy or a failure. You deserve useful help, without a lecture.</p></div>
              <div className="s7-hub-card"><h3>Make it easier.</h3><p>Clear information, practical tools and one manageable next step. Less friction in the everyday things.</p></div>
              <div className="s7-hub-card"><h3>Your pace.</h3><p>Different brains need different ways forward. Take what helps, leave what does not, and come back when you are ready.</p></div>
            </div>
          </section>

        </main>

        <Footer />
      </div>
 );
}
