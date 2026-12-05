import { publicPageMetadata } from '@/lib/seo'
import type { Metadata } from 'next'
import { HomeGateway } from '@/components/HomeGateway'
import styles from './home-explainer.module.css'

export const metadata: Metadata = publicPageMetadata({
  "title": "Tools and guides for neurodivergent adults",
  "description": "Practical tools and plain-language guides for neurodivergent adults. Find support with overwhelm, decisions, money and everyday life admin.",
  "path": "/"
})

export default function HomePage() {
  return <>
    <HomeGateway />
    <section className={styles.explainer} aria-labelledby="planet-video-heading">
      <p className={styles.eyebrow}>A little help, at your pace</p>
      <h2 id="planet-video-heading">HOW PLANET SOR7ED WORKS</h2>
      <video controls muted playsInline preload="none" width={1920} height={1080}
        poster="/media/planet-sorted-explainer-poster.jpg"
        aria-label="How Planet SOR7ED brings tools and guides to WhatsApp"
        aria-describedby="planet-video-note">
        <source src="/media/planet-sorted-explainer.mp4" type="video/mp4" />
        <a href="/media/planet-sorted-explainer.mp4">Watch the Planet SOR7ED explainer</a>
      </video>
      <p id="planet-video-note">28 seconds. Play when you’re ready. Sound optional.</p>
    </section>
  </>
}
