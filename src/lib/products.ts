import { getProductsIndex } from './api'
import type { ProductSummary } from '../types/product'

const PAGE_SIZE = 12

export function buildAllProductsUrlOffset(page: number) {
  // page 1 => offset 0
  return (page - 1) * PAGE_SIZE
}

export async function getAllProducts(page = 1): Promise<{
  products: ProductSummary[]
  count: number
}> {
  const offset = buildAllProductsUrlOffset(page)
  const { results, count } = await getProductsIndex({ limit: PAGE_SIZE, offset })
  return { products: results, count }
}

