'use client'

import type { Card } from '../types'
import { CATEGORY_META } from '../types'

interface CardFrontProps {
  card: Card
  onFavorite: (e: React.MouseEvent) => void
  onExpand: (e: React.MouseEvent) => void
  isFavorite: boolean
  compact?: boolean
}

export function CardFront({ card, onFavorite, onExpand, isFavorite, compact = false }: CardFrontProps) {
  const meta = CATEGORY_META[card.category]

  return (
    <div
      className="card-face"
      style={{
        background: meta.bg,
        color: meta.text,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* accent bar */}
      <div style={{ height: '4px', background: meta.accent, flexShrink: 0 }} />

      {/* card body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: compact ? '12px 14px 12px' : '14px 16px 14px', minHeight: 0, position: 'relative' }}>

        {/* header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: compact ? '8px' : '10px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '7px', fontWeight: 700, color: meta.accent, textTransform: 'lowercase', letterSpacing: '0.06em' }}>
              {meta.label}
            </span>
            <span style={{ fontSize: '7px', fontWeight: 400, color: meta.text, opacity: 0.35 }}>
              {card.number}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <button
              onClick={onFavorite}
              title={isFavorite ? 'remove from favorites' : 'add to favorites'}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '2px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isFavorite ? meta.accent : meta.text,
                opacity: isFavorite ? 1 : 0.35,
                transition: 'opacity 0.15s ease, color 0.15s ease',
                borderRadius: '3px',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = isFavorite ? '1' : '0.35' }}
            >
              <HeartIcon size={10} filled={isFavorite} />
            </button>
          </div>
        </div>

        {/* title */}
        <h2 style={{
          fontSize: compact ? '15px' : '19px',
          fontWeight: 700,
          lineHeight: 1.15,
          marginBottom: compact ? '6px' : '8px',
          letterSpacing: '-0.01em',
          flexShrink: 0,
        }}>
          {card.title}
        </h2>

        {/* description */}
        <p style={{
          fontSize: compact ? '10px' : '11px',
          fontWeight: 400,
          lineHeight: 1.55,
          marginBottom: compact ? '6px' : '8px',
          opacity: 0.82,
          flexShrink: 0,
        }}>
          {card.description}
        </p>

        {/* divider */}
        <div style={{ height: '1px', background: meta.text, opacity: 0.12, marginBottom: compact ? '6px' : '8px', flexShrink: 0 }} />

        {/* how-to section — overflow hidden for text only */}
        <div style={{ flex: 1, overflow: 'hidden', minHeight: 0, paddingBottom: '28px' }}>
          <div style={{
            fontSize: '7px',
            fontWeight: 700,
            color: meta.accent,
            opacity: 0.55,
            letterSpacing: '0.08em',
            textTransform: 'lowercase',
            marginBottom: compact ? '4px' : '5px',
          }}>
            how to
          </div>
          <p style={{
            fontSize: compact ? '9px' : '10px',
            fontWeight: 400,
            lineHeight: 1.6,
            opacity: 0.72,
          }}>
            {card.howTo}
          </p>
        </div>

        {/* gradient + pill anchored to card body, never clipped */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '52px',
          background: `linear-gradient(to bottom, ${meta.bg}00, ${meta.bg} 60%)`,
          pointerEvents: 'none',
          borderRadius: '0 0 10px 10px',
        }} />
        <button
          onClick={onExpand}
          title="expand card"
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: `${meta.accent}18`,
            border: `1px solid ${meta.accent}40`,
            borderRadius: '100px',
            color: meta.accent,
            fontSize: '8px',
            fontWeight: 700,
            fontFamily: "'Satoshi', sans-serif",
            letterSpacing: '0.04em',
            padding: '3px 9px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            whiteSpace: 'nowrap',
            transition: 'background 0.15s ease, border-color 0.15s ease',
          }}
          onMouseEnter={(e) => {
            const b = e.currentTarget as HTMLButtonElement
            b.style.background = `${meta.accent}28`
            b.style.borderColor = `${meta.accent}70`
          }}
          onMouseLeave={(e) => {
            const b = e.currentTarget as HTMLButtonElement
            b.style.background = `${meta.accent}18`
            b.style.borderColor = `${meta.accent}40`
          }}
        >
          <ExpandSmallIcon />
          more
        </button>

      </div>
    </div>
  )
}

function HeartIcon({ size, filled }: { size: number; filled: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 13.7C7.4 13.3 1.5 9.5 1.5 5.5a3 3 0 0 1 5.4-1.8l1.1 1.4 1.1-1.4a3 3 0 0 1 5.4 1.8c0 4-5.9 7.8-6.5 8.2z" />
    </svg>
  )
}

function ExpandSmallIcon() {
  return (
    <svg width={8} height={8} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 1H2a1 1 0 0 0-1 1v3M11 1h3a1 1 0 0 1 1 1v3M5 15H2a1 1 0 0 1-1-1v-3M11 15h3a1 1 0 0 0 1-1v-3" />
    </svg>
  )
}
