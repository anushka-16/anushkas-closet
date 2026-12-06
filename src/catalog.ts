// The closet's fixed categories and subcategories, from the design brief.

export type CategoryKey = 'tops' | 'bottoms' | 'shoes' | 'accessories'

export interface Category {
  key: CategoryKey
  label: string
  subs: { key: string; label: string }[]
}

export const CATEGORIES: Category[] = [
  { key: 'tops', label: 'Tops', subs: [] },
  { key: 'bottoms', label: 'Bottoms', subs: [{ key: 'skirts', label: 'Skirts' }, { key: 'jeans', label: 'Jeans' }] },
  { key: 'shoes', label: 'Shoes', subs: [] },
  {
    key: 'accessories',
    label: 'Accessories',
    subs: [
      { key: 'bangles', label: 'Bangles' },
      { key: 'earrings', label: 'Earrings' },
      { key: 'necklaces', label: 'Necklaces' },
      { key: 'hair-clips', label: 'Hair clips' },
    ],
  },
]

// What one piece is called, for default names like "Red top".
const SINGULAR: Record<string, string> = {
  tops: 'top', bottoms: 'bottom', shoes: 'shoes', accessories: 'accessory',
  skirts: 'skirt', jeans: 'jeans', bangles: 'bangles', earrings: 'earrings', necklaces: 'necklace', 'hair-clips': 'hair clip',
}
export function pieceName(category: CategoryKey, sub?: string) {
  return SINGULAR[sub ?? category] ?? SINGULAR[category]
}

export function findCategory(key: string | undefined) {
  return CATEGORIES.find((c) => c.key === key)
}

// The Closet's accessory tabs: all four can be worn at once.
export const ACCESSORY_TABS = [
  { key: 'bangles', label: 'BANGLES' },
  { key: 'earrings', label: 'EARRINGS' },
  { key: 'necklaces', label: 'NECKLACE' },
  { key: 'hair-clips', label: 'HAIR CLIP' },
]
