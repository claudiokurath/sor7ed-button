'use client'

import Image from 'next/image'
import { useState } from 'react'

/** CMS covers are decorative beside the card title; failures leave a text card. */
export function ContentCover({ src }: { src?: string | null }) {
  const [failedSource, setFailedSource] = useState<string | null>(null)
  if (!src || failedSource === src) return null
  try {
    const url = new URL(src, 'https://www.planetsorted.com')
    if (url.protocol !== 'https:' || url.username || url.password ||
        (!src.startsWith('https://') && (!src.startsWith('/') || src.startsWith('//')))) return null
  } catch { return null }

  // External Notion covers need no image-proxy allowlist and are never fetched
  // by our server. Notion file uploads already use the stable Storage copy.
  return <Image src={src} alt="" width={640} height={400} unoptimized
    loading="lazy" referrerPolicy="no-referrer" className="sorted-preview-cover"
    onError={() => setFailedSource(src)} />
}
