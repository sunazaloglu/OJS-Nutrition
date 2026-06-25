export type PriceInfo = {
  profit: number | null
  total_price: number
  discounted_price: number | null
  price_per_servings: number
  discount_percentage: number | null
}

export type ProductSummary = {
  id: string
  name: string
  slug: string
  short_explanation: string
  photo_src: string
  comment_count: number
  average_star: number
  price_info: PriceInfo
}

export type ProductVariant = {
  id: string
  size: {
    gram?: number
    pieces?: number
    total_services: number
  }
  aroma: string
  price: PriceInfo
  photo_src: string
  is_available: boolean
}

export type ProductDetail = {
  id: string
  name: string
  slug: string
  short_explanation: string
  explanation?: {
    usage?: string
    features?: string
    description?: string
    nutritional_content?: {
      ingredients: Array<{ aroma: string | null; value: string }>
      nutrition_facts?: {
        ingredients: Array<{ name: string; amounts: string[] }>
        portion_sizes: string[]
      }
      amino_acid_facts?: {
        ingredients: Array<{ name: string; amounts: string[] }>
        portion_sizes: string[]
      } | null
    } | null
  }
  main_category_id: string
  sub_category_id: string
  tags: string[]
  variants: ProductVariant[]
  comment_count: number
  average_star: number
}

