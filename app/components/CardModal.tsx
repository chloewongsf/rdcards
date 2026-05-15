'use client'

import { useEffect } from 'react'
import type { Card } from '../types'
import { CATEGORY_META } from '../types'

interface CardModalProps {
  card: Card | null
  isFavorite: boolean
  onClose: () => void
  onFavorite: () => void
}

export function CardModal({ card, isFavorite, onClose, onFavorite }: CardModalProps) {
  useEffect(() => {
    if (!card) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [card, onClose])

  useEffect(() => {
    if (card) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [card])

  if (!card) return null

  const meta = CATEGORY_META[card.category]

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content"
        style={{
          background: meta.bg,
          color: meta.text,
          borderRadius: '14px',
          width: '100%',
          maxWidth: '540px',
          overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(0,0,0,0.22), 0 8px 24px rgba(0,0,0,0.1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* accent bar */}
        <div style={{ height: '5px', background: meta.accent }} />

        <div style={{ padding: '28px 32px 32px' }}>
          {/* header */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                fontSize: '9px',
                fontWeight: 700,
                color: meta.accent,
                letterSpacing: '0.08em',
                textTransform: 'lowercase',
              }}>
                {meta.label}
              </span>
              <span style={{ fontSize: '9px', fontWeight: 400, opacity: 0.35 }}>
                {card.number}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={onFavorite}
                title={isFavorite ? 'remove from favorites' : 'add to favorites'}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: isFavorite ? meta.accent : meta.text,
                  opacity: isFavorite ? 1 : 0.45,
                  transition: 'opacity 0.15s, color 0.15s',
                  padding: '4px 8px',
                  borderRadius: '6px',
                }}
              >
                <HeartIcon size={13} filled={isFavorite} />
                {isFavorite ? 'saved' : 'save'}
              </button>
              <button
                onClick={onClose}
                title="close"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  color: meta.text,
                  opacity: 0.45,
                  transition: 'opacity 0.15s, background 0.15s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; (e.currentTarget as HTMLButtonElement).style.background = `${meta.text}18` }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.45'; (e.currentTarget as HTMLButtonElement).style.background = 'none' }}
              >
                <CloseIcon size={14} />
              </button>
            </div>
          </div>

          {/* title */}
          <h1 style={{
            fontSize: '28px',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '14px',
            letterSpacing: '-0.02em',
          }}>
            {card.title}
          </h1>

          {/* description */}
          <p style={{
            fontSize: '15px',
            fontWeight: 400,
            lineHeight: 1.6,
            marginBottom: '20px',
            opacity: 0.85,
          }}>
            {card.description}
          </p>

          {/* divider */}
          <div style={{ height: '1px', background: meta.text, opacity: 0.12, marginBottom: '20px' }} />

          {/* how to */}
          <div style={{
            fontSize: '9px',
            fontWeight: 700,
            color: meta.accent,
            opacity: 0.6,
            letterSpacing: '0.1em',
            marginBottom: '10px',
            textTransform: 'lowercase',
          }}>
            how to
          </div>

          <p style={{
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: 1.7,
            opacity: 0.78,
          }}>
            {card.howTo}
          </p>
        </div>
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

function CloseIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 2l12 12M14 2L2 14" />
    </svg>
  )
}
