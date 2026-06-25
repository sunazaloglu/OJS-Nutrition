import type { PriceInfo, ProductDetail, ProductSummary, ProductVariant } from '../types/product'
import { toFiniteNumber } from '../utils/format'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ??
  'https://fe1111.projects.academy.onlyjs.com/api/v1'

const MEDIA_BASE_URL = API_BASE_URL.replace(/\/api\/v1\/?$/, '')

function toPhotoUrl(photoSrc: string) {
  if (photoSrc.startsWith('http')) return photoSrc
  if (photoSrc.startsWith('/')) return `${MEDIA_BASE_URL}${photoSrc}`
  return photoSrc
}

async function fetchJson<T>(url: string, options?: RequestInit) {
  const res = await fetch(url, options)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`)
  }
  const json: T = await res.json()
  return json
}

type ApiResponse<T> = {
  status: string
  data: T
}

/** Liste/detay cevaplarında fiyat alanlarını her zaman güvenli sayıya çevir */
function normalizePriceInfo(raw: PriceInfo | Record<string, unknown>): PriceInfo {
  const p = raw as Record<string, unknown>
  return {
    profit: p.profit === null || p.profit === undefined ? null : toFiniteNumber(p.profit),
    total_price: toFiniteNumber(p.total_price, 0),
    discounted_price:
      p.discounted_price === null || p.discounted_price === undefined
        ? null
        : toFiniteNumber(p.discounted_price),
    price_per_servings: toFiniteNumber(p.price_per_servings, 0),
    discount_percentage:
      p.discount_percentage === null || p.discount_percentage === undefined
        ? null
        : toFiniteNumber(p.discount_percentage),
  }
}

export async function getBestSellers(): Promise<ProductSummary[]> {
  const url = `${API_BASE_URL}/products/best-sellers`
  const json = await fetchJson<ApiResponse<ProductSummary[]>>(url)
  return json.data
    .map((p) => ({
      ...p,
      photo_src: toPhotoUrl(p.photo_src),
    }))
    .map((p) => ({
      ...p,
      price_info: normalizePriceInfo(p.price_info as PriceInfo),
      comment_count: toFiniteNumber(p.comment_count, 0),
      average_star: toFiniteNumber(p.average_star, 0),
    }))
}

export async function getProductsIndex({
  limit,
  offset,
}: {
  limit: number
  offset: number
}): Promise<{ results: ProductSummary[]; count: number }> {
  const url = new URL(`${API_BASE_URL}/products`)
  url.searchParams.set('limit', String(limit))
  url.searchParams.set('offset', String(offset))

  const json = await fetchJson<ApiResponse<{ count: number; results: ProductSummary[] }>>(
    url.toString(),
  )

  return {
    count: Number(json.data.count),
    results: json.data.results.map((p) => ({
      ...p,
      photo_src: toPhotoUrl(p.photo_src),
      comment_count: toFiniteNumber(p.comment_count, 0),
      average_star: toFiniteNumber(p.average_star, 0),
      price_info: normalizePriceInfo(p.price_info),
    })),
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDetail> {
  const url = `${API_BASE_URL}/products/${encodeURIComponent(slug)}`
  const json = await fetchJson<ApiResponse<ProductDetail>>(url)

  const data = json.data
  const variants: ProductVariant[] = data.variants.map((v) => ({
    ...v,
    photo_src: toPhotoUrl(v.photo_src),
    price: normalizePriceInfo(v.price),
    size: {
      ...v.size,
      gram: v.size.gram === undefined ? undefined : Number(v.size.gram),
      pieces: v.size.pieces === undefined ? undefined : Number(v.size.pieces),
      total_services: Number(v.size.total_services),
    },
  }))

  return {
    ...data,
    average_star: toFiniteNumber(data.average_star, 0),
    comment_count: toFiniteNumber(data.comment_count, 0),
    variants,
  }
}

