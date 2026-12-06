'use client'

import Image from 'next/image'
import { useState } from 'react'

/** CMS covers are decorative beside the card title; failures leave a text card. */
export function ContentCover({ src }: { src?: string | null }) {
  const [failedSource, setFailedSource] = useState<string | null>(null)
  if (!src || failedSource === src) return null
  let optimize = false
  try {
    const url = new URL(src, 'https://www.planetsorted.com')
    if (url.protocol !== 'https:' || url.username || url.password ||
        (!src.startsWith('https://') && (!src.startsWith('/') || src.startsWith('//')))) return null
    optimize = src.startsWith('/') ||
      (url.hostname === 'wyxvbzbqbznqjftbgcxc.supabase.co' && url.pathname.startsWith('/storage/v1/object/public/'))
  } catch { return null }

  // Stable synced covers and local artwork use the same-origin optimizer.
  // Other external CMS covers retain direct loading without a broad allowlist.
  return <Image src={src} alt="" width={640} height={400} unoptimized={!optimize}
    sizes="(max-width: 599px) 90vw, (max-width: 959px) 45vw, 25vw"
    loading="lazy" referrerPolicy="no-referrer" className="sorted-preview-cover"
    onError={() => setFailedSource(src)} />
}
