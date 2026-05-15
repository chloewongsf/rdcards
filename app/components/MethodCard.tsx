'use client'

import { useRef, useEffect } from 'react'
import type { Card } from '../types'
import { CardFront } from './CardFront'
import { CardBack } from './CardBack'

interface MethodCardProps {
  card: Card
  isFlipped: boolean
  isFavorite: boolean
  onFlip: () => void
  onFavorite: () => void
  onExpand: () => void
  animateClass?: string
  style?: React.CSSProperties
}

export function MethodCard({
  card,
  isFlipped,
  isFavorite,
  onFlip,
  onFavorite,
  onExpand,
  animateClass = '',
  style,
}: MethodCardProps) {
  const innerRef = useRef<HTMLDivElement>(null)

  function handleFavorite(e: React.MouseEvent) {
    e.stopPropagation()
    onFavorite()
  }

  function handleExpand(e: React.MouseEvent) {
    e.stopPropagation()
    onExpand()
  }

  return (
    <div
      className={`card-scene ${animateClass}`}
      style={{
        width: '100%',
        aspectRatio: '63 / 88',
        cursor: 'pointer',
        borderRadius: '10px',
        boxShadow: 'var(--card-shadow)',
        transition: 'box-shadow 0.2s ease',
        ...style,
      }}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      aria-label={`${card.title} — click to flip`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip() } }}
    >
      <div
        ref={innerRef}
        className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}
        style={{ borderRadius: '10px' }}
      >
        <CardFront
          card={card}
          onFavorite={handleFavorite}
          onExpand={handleExpand}
          isFavorite={isFavorite}
        />
        <CardBack category={card.category} />
      </div>
    </div>
  )
}
