'use client'

import Image from 'next/image'
import { useState } from 'react'

/** Supplied previews fall back to their synced CMS cover, then to a text card. */
export function ContentCover({ src, fallbackSrc }: { src?: string | null; fallbackSrc?: string | null }) {
  const [failedSources, setFailedSources] = useState<string[]>([])
  const source = [src, fallbackSrc].find(value => value && !failedSources.includes(value))
  if (!source) return null
  let optimize = false
  try {
    const url = new URL(source, 'https://www.planetsorted.com')
    if (url.protocol !== 'https:' || url.username || url.password ||
        (!source.startsWith('https://') && (!source.startsWith('/') || source.startsWith('//')))) return null
    optimize = source.startsWith('/') ||
      (url.hostname === 'wyxvbzbqbznqjftbgcxc.supabase.co' && url.pathname.startsWith('/storage/v1/object/public/'))
  } catch { return null }

  // Stable synced covers and local artwork use the same-origin optimizer.
  // Other external CMS covers retain direct loading without a broad allowlist.
  return <Image src={source} alt="" width={640} height={400} unoptimized={!optimize}
    sizes="(max-width: 599px) 90vw, (max-width: 959px) 45vw, 25vw"
    loading="lazy" referrerPolicy="no-referrer" className="sorted-preview-cover"
    data-supplied-preview={source.startsWith('/images/content-previews/')}
    onError={() => setFailedSources(values => [...values, source])} />
}
