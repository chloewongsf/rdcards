'use client'

import type { Category } from '../types'

interface CardBackProps {
  category: Category
}

export function CardBack({ category }: CardBackProps) {
  return (
    <div className={`card-face card-face-back back-${category}`} style={{ position: 'absolute', inset: 0 }}>
      <div className="back-border-outer" />
      <div className="back-border-inner" />
      {category === 'empathize' && <EmpathizeBack />}
      {category === 'define' && <DefineBack />}
      {category === 'ideate' && <IdeateBack />}
      {category === 'prototype' && <PrototypeBack />}
      {category === 'test' && <TestBack />}
    </div>
  )
}

function EmpathizeBack() {
  return (
    <>
      <div className="back-corner tl" />
      <div className="back-corner tr" />
      <div className="back-corner bl" />
      <div className="back-corner br" />
      <div className="back-medallion">
        <div className="back-star" />
      </div>
    </>
  )
}

function DefineBack() {
  const accent = 'rgba(61,102,64,0.28)'
  const leafPositions = [
    { top: '22px', left: '22px', transform: 'rotate(45deg)' },
    { top: '22px', right: '22px', transform: 'rotate(135deg)' },
    { bottom: '22px', left: '22px', transform: 'rotate(-45deg)' },
    { bottom: '22px', right: '22px', transform: 'rotate(-135deg)' },
    { top: '22px', left: '50%', transform: 'translateX(-50%) rotate(90deg)' },
    { bottom: '22px', left: '50%', transform: 'translateX(-50%) rotate(-90deg)' },
  ]
  return (
    <>
      {leafPositions.map((pos, i) => (
        <div
          key={i}
          className="back-leaf"
          style={{ position: 'absolute', background: accent, ...pos }}
        />
      ))}
      <div className="back-starburst" />
    </>
  )
}

function IdeateBack() {
  const petalAngles = [0, 45, 90, 135, 180, 225, 270, 315]
  return (
    <>
      <div className="back-corner-diamond tl" />
      <div className="back-corner-diamond tr" />
      <div className="back-corner-diamond bl" />
      <div className="back-corner-diamond br" />
      <div className="back-flower">
        <div className="back-flower-ring" />
        {petalAngles.map((angle) => (
          <div
            key={angle}
            className="back-flower-petal"
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-18px)`,
            }}
          />
        ))}
        <div className="back-flower-center" />
      </div>
    </>
  )
}

function PrototypeBack() {
  return (
    <>
      <div className="back-compass back-compass-1">
        <div className="back-compass-ring" />
        <div className="back-compass-inner" />
        <div className="back-compass-dot" />
      </div>
      <div className="back-compass back-compass-2">
        <div className="back-compass-ring" />
        <div className="back-compass-inner" />
        <div className="back-compass-dot" />
      </div>
    </>
  )
}

function TestBack() {
  return (
    <>
      <div className="back-geo-corner tl" />
      <div className="back-geo-corner tr" />
      <div className="back-geo-corner bl" />
      <div className="back-geo-corner br" />
      <div className="back-geo-group">
        <div className="back-geo-outer" />
        <div className="back-geo-mid" />
        <div className="back-geo-inner" />
      </div>
    </>
  )
}
