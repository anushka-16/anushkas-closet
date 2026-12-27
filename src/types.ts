// Shapes of everything the closet stores online. Shared by the app and the Netlify function.

export type CategoryKey = 'tops' | 'bottoms' | 'shoes' | 'accessories'

export interface Item {
  id: string
  category: CategoryKey
  subcategory?: string        // skirts · jeans · bangles · earrings · necklaces · hair-clips
  name: string
  colour?: string             // colour name (e.g. Red), suggested from the photo
  pattern?: string            // e.g. plain, plaid, stripes, floral
  vibe?: string               // one of the vibe tags
  note?: string               // the sticky note
  favourite?: boolean         // ♥ pieces DRESS ME picks more often
  image: string               // key of the cut-out in image storage
  createdAt: string
}

export type CoverStyle = 'mag' | 'album' | 'news'

export interface Look {
  id: string
  title: string
  cover: CoverStyle
  itemIds: string[]           // top, bottom, shoes and any accessories worn
  createdAt: string
}

/* A piece as remembered in an outfit that was liked or not. No id when it comes from an old photo. */
export type Worn = Pick<Item, 'category' | 'subcategory' | 'colour' | 'pattern'> & { id?: string }

export interface Example {
  id: string
  liked: boolean
  pieces: Worn[]
  createdAt: string
}

export interface BodyPoints {
  // Positions on my photo as fractions of its width and height (0 to 1).
  head: [number, number]
  neck: [number, number]
  shoulderL: [number, number]
  shoulderR: [number, number]
  waist: [number, number]
  wristL: [number, number]
  wristR: [number, number]
  feet: [number, number]
}

export interface Settings {
  vibes: string[]
  photo?: { image: string; aspect: number; points?: BodyPoints }   // aspect = width / height
}

export const DEFAULT_SETTINGS: Settings = {
  vibes: ['Work', 'Date night', 'Going out', 'Weekend'],
}
