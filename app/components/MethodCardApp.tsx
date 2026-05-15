'use client'

import { useState, useEffect, useRef } from 'react'
import type { Card, FilterCategory, ViewMode } from '../types'
import { CATEGORY_META } from '../types'
import { CARDS } from '../data/cards'
import { MethodCard } from './MethodCard'
import { CardModal } from './CardModal'

const ALL_CATEGORIES: FilterCategory[] = ['all', 'empathize', 'define', 'ideate', 'prototype', 'test', 'favorites']

export function MethodCardApp() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set())
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [cardOrder, setCardOrder] = useState<string[]>(() => CARDS.map((c) => c.id))
  const [darkMode, setDarkMode] = useState(false)
  const [modalCard, setModalCard] = useState<Card | null>(null)
  const [shuffling, setShuffling] = useState(false)
  const [dealingId, setDealingId] = useState<string | null>(null)
  const singleCardRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  // ─── load from localStorage ───
  useEffect(() => {
    try {
      const fav = localStorage.getItem('rd-method-favorites')
      if (fav) setFavorites(new Set(JSON.parse(fav)))
      const dm = localStorage.getItem('rd-method-darkmode')
      if (dm) setDarkMode(JSON.parse(dm))
    } catch {}
  }, [])

  // ─── persist favorites ───
  useEffect(() => {
    try { localStorage.setItem('rd-method-favorites', JSON.stringify([...favorites])) } catch {}
  }, [favorites])

  // ─── persist dark mode and apply class ───
  useEffect(() => {
    try { localStorage.setItem('rd-method-darkmode', JSON.stringify(darkMode)) } catch {}
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // ─── keyboard navigation ───
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (modalCard) {
        if (e.key === 'Escape') setModalCard(null)
        return
      }
      if (viewMode !== 'single') return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setCurrentIndex((i) => Math.max(0, i - 1))
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setCurrentIndex((i) => Math.min(filtered.length - 1, i + 1))
      } else if (e.key === ' ') {
        e.preventDefault()
        const card = filtered[currentIndex]
        if (card) toggleFlip(card.id)
      } else if (e.key === 'Escape') {
        setViewMode('grid')
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  // ─── filtered + ordered cards ───
  const orderedCards = cardOrder
    .map((id) => CARDS.find((c) => c.id === id))
    .filter(Boolean) as Card[]

  const filtered = orderedCards.filter((card) => {
    if (activeCategory === 'favorites') return favorites.has(card.id)
    if (activeCategory !== 'all' && card.category !== activeCategory) return false
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      return card.title.toLowerCase().includes(q) || card.description.toLowerCase().includes(q)
    }
    return true
  })

  // clamp currentIndex when filtered list changes
  useEffect(() => {
    setCurrentIndex((i) => Math.min(i, Math.max(0, filtered.length - 1)))
  }, [filtered.length])

  // ─── actions ───
  function toggleFlip(id: string) {
    setFlippedCards((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function shuffle() {
    setShuffling(true)
    setTimeout(() => {
      const shuffled = [...cardOrder]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      setCardOrder(shuffled)
      setCurrentIndex(0)
      setTimeout(() => setShuffling(false), 400)
    }, 150)
  }

  function drawRandom() {
    if (filtered.length === 0) return
    const card = filtered[Math.floor(Math.random() * filtered.length)]
    setDealingId(card.id)
    setTimeout(() => {
      setModalCard(card)
      setDealingId(null)
    }, 420)
  }

  function handleCategoryChange(cat: FilterCategory) {
    setActiveCategory(cat)
    setCurrentIndex(0)
  }

  function handleSearchChange(q: string) {
    setSearchQuery(q)
    setCurrentIndex(0)
  }

  // ─── touch swipe for single view ───
  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 40) {
      if (dx < 0) setCurrentIndex((i) => Math.min(filtered.length - 1, i + 1))
      else setCurrentIndex((i) => Math.max(0, i - 1))
    }
    touchStartX.current = null
  }

  const currentCard = filtered[currentIndex]

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--app-bg)', color: 'var(--app-text)', fontFamily: "'Satoshi', sans-serif", transition: 'background 0.3s ease, color 0.3s ease' }}>

      {/* ─── header ─── */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        background: 'var(--nav-bg)',
        borderBottom: '1px solid var(--nav-border)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
          {/* top bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '54px' }}>
            <span style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em', color: 'var(--app-text)' }}>
              r&amp;d method cards
              <span style={{ fontWeight: 400, opacity: 0.42, marginLeft: '8px', fontSize: '13px' }}>chloe wong</span>
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {/* counter */}
              <span style={{ fontSize: '11px', fontWeight: 400, color: 'var(--app-text)', opacity: 0.45 }}>
                {filtered.length} of {activeCategory === 'all' ? 50 : activeCategory === 'favorites' ? favorites.size : 10}
              </span>

              {/* view toggle */}
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'single' : 'grid')}
                title={viewMode === 'grid' ? 'single card view' : 'grid view'}
                className="icon-btn"
                aria-label="toggle view"
              >
                {viewMode === 'grid' ? <SingleViewIcon /> : <GridViewIcon />}
              </button>

              {/* shuffle */}
              <button onClick={shuffle} className="icon-btn" title="shuffle cards" aria-label="shuffle cards">
                <ShuffleIcon />
              </button>

              {/* draw */}
              <button
                onClick={drawRandom}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 12px',
                  borderRadius: '100px',
                  border: '1px solid var(--nav-border)',
                  background: 'var(--pill-bg)',
                  color: 'var(--app-text)',
                  fontSize: '11px',
                  fontWeight: 700,
                  fontFamily: "'Satoshi', sans-serif",
                  cursor: 'pointer',
                  transition: 'background 0.15s, transform 0.12s',
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'none' }}
              >
                <DrawIcon />
                draw
              </button>

              {/* dark mode */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="icon-btn"
                title={darkMode ? 'light mode' : 'dark mode'}
                aria-label="toggle dark mode"
              >
                {darkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>

          {/* nav row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '10px', gap: '12px', flexWrap: 'wrap' }}>
            {/* category pills */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              {ALL_CATEGORIES.map((cat) => {
                const isActive = cat === activeCategory
                const catClass = isActive && cat !== 'all' && cat !== 'favorites'
                  ? `cat-pill active-${cat}`
                  : isActive ? 'cat-pill active' : 'cat-pill'
                return (
                  <button
                    key={cat}
                    className={catClass}
                    onClick={() => handleCategoryChange(cat)}
                    aria-pressed={isActive}
                  >
                    {cat === 'favorites' ? (
                      <>
                        <HeartIconSmall filled={favorites.size > 0} />
                        favorites
                        {favorites.size > 0 && (
                          <span style={{ opacity: 0.6, fontSize: '10px', fontWeight: 400 }}>({favorites.size})</span>
                        )}
                      </>
                    ) : cat}
                  </button>
                )
              })}
            </div>

            {/* search */}
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--app-text)',
                opacity: 0.38,
                pointerEvents: 'none',
                display: 'flex',
              }}>
                <SearchIcon />
              </span>
              <input
                type="search"
                className="search-input"
                placeholder="search cards…"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                aria-label="search cards"
              />
            </div>
          </div>
        </div>
      </header>

      {/* ─── main content ─── */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '28px 24px 48px' }}>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--app-text)', opacity: 0.38 }}>
            <p style={{ fontSize: '14px', fontWeight: 400 }}>no cards match this filter</p>
          </div>
        ) : viewMode === 'grid' ? (
          // ─── grid view ───
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: '16px',
          }}>
            {filtered.map((card, idx) => (
              <div
                key={card.id}
                className={`card-enter ${shuffling ? 'card-shuffle' : ''} ${dealingId === card.id ? 'card-deal' : ''}`}
                style={{ animationDelay: `${Math.min(idx * 30, 400)}ms` }}
              >
                <MethodCard
                  card={card}
                  isFlipped={flippedCards.has(card.id)}
                  isFavorite={favorites.has(card.id)}
                  onFlip={() => toggleFlip(card.id)}
                  onFavorite={() => toggleFavorite(card.id)}
                  onExpand={() => setModalCard(card)}
                />
              </div>
            ))}
          </div>
        ) : (
          // ─── single card view ───
          <div
            ref={singleCardRef}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {currentCard && (
              <div style={{ width: '100%', maxWidth: '280px' }}>
                <MethodCard
                  key={currentCard.id}
                  card={currentCard}
                  isFlipped={flippedCards.has(currentCard.id)}
                  isFavorite={favorites.has(currentCard.id)}
                  onFlip={() => toggleFlip(currentCard.id)}
                  onFavorite={() => toggleFavorite(currentCard.id)}
                  onExpand={() => setModalCard(currentCard)}
                  animateClass="card-enter"
                />
              </div>
            )}

            {/* navigation controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                className="single-nav-btn"
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={currentIndex === 0}
                aria-label="previous card"
              >
                <ChevronLeft />
              </button>

              <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--app-text)', opacity: 0.5, minWidth: '60px', textAlign: 'center' }}>
                {currentIndex + 1} / {filtered.length}
              </span>

              <button
                className="single-nav-btn"
                onClick={() => setCurrentIndex((i) => Math.min(filtered.length - 1, i + 1))}
                disabled={currentIndex >= filtered.length - 1}
                aria-label="next card"
              >
                <ChevronRight />
              </button>
            </div>

            <p style={{ fontSize: '11px', color: 'var(--app-text)', opacity: 0.3, textAlign: 'center' }}>
              ← → arrow keys · space to flip · esc to exit
            </p>
          </div>
        )}
      </main>

      {/* ─── modal ─── */}
      <CardModal
        card={modalCard}
        isFavorite={modalCard ? favorites.has(modalCard.id) : false}
        onClose={() => setModalCard(null)}
        onFavorite={() => { if (modalCard) toggleFavorite(modalCard.id) }}
      />
    </div>
  )
}

/* ─── icon components ─── */

function HeartIconSmall({ filled }: { filled: boolean }) {
  return (
    <svg width={9} height={9} viewBox="0 0 16 16" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 13.7C7.4 13.3 1.5 9.5 1.5 5.5a3 3 0 0 1 5.4-1.8l1.1 1.4 1.1-1.4a3 3 0 0 1 5.4 1.8c0 4-5.9 7.8-6.5 8.2z" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="6.5" cy="6.5" r="4.5" />
      <path d="M10 10l3.5 3.5" />
    </svg>
  )
}

function GridViewIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="1" width="6" height="6" rx="1" />
      <rect x="9" y="1" width="6" height="6" rx="1" />
      <rect x="1" y="9" width="6" height="6" rx="1" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
    </svg>
  )
}

function SingleViewIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="1" width="8" height="14" rx="1.5" />
    </svg>
  )
}

function ShuffleIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 3 21 3 21 8" />
      <line x1="4" y1="20" x2="21" y2="3" />
      <polyline points="21 16 21 21 16 21" />
      <line x1="15" y1="15" x2="21" y2="21" />
      <line x1="4" y1="4" x2="9" y2="9" />
    </svg>
  )
}

function DrawIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="9" height="12" rx="1.5" />
      <rect x="5" y="1" width="9" height="12" rx="1.5" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function ChevronLeft() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function ChevronRight() {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}
