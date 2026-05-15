export type Category = 'empathize' | 'define' | 'ideate' | 'prototype' | 'test'

export type FilterCategory = Category | 'all' | 'favorites'

export type ViewMode = 'grid' | 'single'

export interface Card {
  id: string
  number: string
  category: Category
  title: string
  description: string
  howTo: string
}

export interface CategoryMeta {
  label: string
  bg: string
  accent: string
  text: string
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  empathize: { label: 'empathize', bg: '#f5ede0', accent: '#c4426a', text: '#2e1018' },
  define:    { label: 'define',    bg: '#f0ede0', accent: '#3d6640', text: '#141f14' },
  ideate:    { label: 'ideate',    bg: '#f0ede0', accent: '#4a3a9a', text: '#1a1030' },
  prototype: { label: 'prototype', bg: '#ece4f8', accent: '#6638b8', text: '#1a0e38' },
  test:      { label: 'test',      bg: '#fce8e0', accent: '#e05828', text: '#2a1208' },
}
