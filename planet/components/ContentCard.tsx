import { INTERACTIVE_TOOL_ROUTES } from '@/lib/standaloneRoutes'
import { ArrowIcon } from '@/components/ArrowIcon'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { getCategoryStyle } from '@/lib/categoryStyles'
import { ToolWhatsAppCta } from '@/components/ToolWhatsAppCta'
import { ContentCover } from '@/components/ContentCover'
import './ContentCard.css'
import { contentPreviewImage } from '@/lib/content/previewImages'

interface ContentCardProps {
  href: string
  title: string
  summary?: string
  category?: string | null
  coverImage?: string | null
  layout?: 'card' | 'row' | 'book'
}

export function ContentCard({ href, title, summary, category, coverImage, layout = 'card' }: ContentCardProps) {
  const categoryStyle = getCategoryStyle(category)
  const description = summary?.replace(/<br\s*\/?\s*>/gi, '\n').replace(/<[^>]*>/g, '').replace(/^#{1,6}\s+/gm, '').replace(/\*\*/g, '').replace(/^OVERVIEW\s*/i, '').trim().split(/\n\s*\n/)[0]
  const item = href.match(/^\/(tools|guidebooks)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?$/)
  const preview = item ? contentPreviewImage(item[2]) : undefined
  const heading = <h3 className="sorted-preview-title font-bebas">{title}</h3>

  if (layout === 'book' && item) return (
    <article className="sorted-guide-book" style={{ '--book-accent': categoryStyle?.accent || '#FFBA2E' } as CSSProperties}>
      <Link href={href} aria-label={title} title={title}>
        <ContentCover src={preview || coverImage} fallbackSrc={preview ? coverImage : undefined} />
        {categoryStyle ? <span className="sorted-guide-book__category">{categoryStyle.label}</span> : null}
        <h3>{title}</h3>
        {description ? <p className="sorted-guide-book__intro">{description}</p> : null}
        <span className="sorted-guide-book__arrow"><ArrowIcon /></span>
      </Link>
    </article>
  )

  if (layout === 'row' && item?.[1] === 'guidebooks') return (
    <article className="sorted-guide-row">
      <Link href={href}>
        <div>{categoryStyle ? <span className="sorted-guide-category" style={{ color: categoryStyle.accent }}>{categoryStyle.label}</span> : null}<h3>{title}</h3>{description ? <p>{description}</p> : null}</div>
        <span className="sorted-guide-arrow"><ArrowIcon /></span>
      </Link>
      <div className="sorted-preview-action print:hidden"><ToolWhatsAppCta slug={item[2]} context="article" returnPath={href} compact /></div>
    </article>
  )

  return (
    <article className="sorted-preview-card">
      <Link href={href} aria-label={title} className="sorted-preview-link">
        <ContentCover src={preview || coverImage} fallbackSrc={preview ? coverImage : undefined} />
        <div className="sorted-preview-heading-plain">{heading}</div>
        {(categoryStyle || description) ? (
          <div className="sorted-preview-description">
            {categoryStyle ? <span className="sorted-preview-category" style={{ color: categoryStyle.accent }}>{categoryStyle.label}</span> : null}
            {description ? <p>{description}</p> : null}
          </div>
        ) : null}
      </Link>
      {item ? (
        <div className="sorted-preview-action print:hidden">
          {item[1] === 'tools' && INTERACTIVE_TOOL_ROUTES[item[2]] ? <Link href={INTERACTIVE_TOOL_ROUTES[item[2]]} className="mb-3 inline-flex min-h-12 w-full items-center justify-center gap-3 bg-[#FFBA2E] px-5 py-3 font-bebas text-xl uppercase text-black">Use tool <span aria-hidden="true">→</span></Link> : null}
          <ToolWhatsAppCta slug={item[2]} context={item[1] === 'guidebooks' ? 'article' : 'tool'} returnPath={href} compact />
        </div>
      ) : null}
    </article>
  )
}
