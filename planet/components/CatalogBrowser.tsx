'use client'

import { useEffect, useRef, useState } from 'react'
import { CATEGORY_LIST } from '@/lib/categoryStyles'
import type { CatalogItem, CollectionType } from '@/components/CollectionCatalog'
import { ContentCard } from '@/components/ContentCard'
import './CatalogBrowser.css'

export function CatalogBrowser({ items, type }: { items: CatalogItem[]; type: CollectionType }) {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? items : items.filter(item => item.category === category)
  const grid = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const touch = matchMedia('(hover: none)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let observer: IntersectionObserver | undefined
    const update = () => {
      observer?.disconnect()
      const cards = grid.current?.querySelectorAll('.sorted-art-card')
      cards?.forEach(card => card.classList.remove('is-on'))
      if (!touch.matches || reduced.matches || !('IntersectionObserver' in window)) return
      observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('is-on', entry.intersectionRatio > .6)), { threshold: [0, .6, 1] })
      cards?.forEach(card => observer?.observe(card))
    }
    update()
    touch.addEventListener('change', update)
    reduced.addEventListener('change', update)
    return () => { observer?.disconnect(); touch.removeEventListener('change', update); reduced.removeEventListener('change', update) }
  }, [category, items])
  const route = type === 'Tool' ? '/tools' : '/guidebooks'
  const label = type === 'Tool' ? 'tools' : 'guides'
  return <div className="sorted-catalog-browser">
    <div role="group" aria-label={`Filter ${label} by topic`} className="sorted-catalog-filters">
      {['All', ...CATEGORY_LIST.filter(topic => items.some(item => item.category === topic.label)).map(item => item.label)].map(name => <button type="button" key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>)}
    </div>
    <p className="sorted-catalog-count" role="status" aria-live="polite">{shown.length} {shown.length === 1 ? type === 'Tool' ? 'tool' : 'guide' : label}{category !== 'All' ? ` in ${category}` : ''}</p>
    {shown.length ? <div className="sorted-guide-grid" ref={grid}>
      {shown.map(item => <ContentCard key={item.slug} href={`${route}/${item.slug}`} title={item.title}
        summary={(type === 'Article' ? item.excerpt || item.summary : item.summary || item.excerpt) || undefined} category={item.category} coverImage={item.cover_image} layout="book" />)}
    </div> : <div className="sorted-catalog-empty"><p>Nothing published in {category} yet.</p><button type="button" onClick={() => setCategory('All')}>Show all {label} →</button></div>}
  </div>
}
