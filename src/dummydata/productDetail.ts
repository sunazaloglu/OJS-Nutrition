import type { ProductDetail } from '../types/product'

import aromaAImg from '@assets/milk-protein-d7add9a5-8742-4daa-9b99-36544a3bb6c9.png'
import aromaBImg from '@assets/collagen-coffee-b2c11e79-15d5-4d37-91fb-db786b34b972.png'

export const productDetailDummy: ProductDetail = {
  id: 'whey-protein-1',
  name: 'WHEY PROTEIN',
  slug: 'whey-protein',
  short_explanation: 'En Saf Whey',
  main_category_id: 'protein',
  sub_category_id: 'proteinler',
  tags: ['VEJETARYEN', 'GLUTENSİZ'],
  variants: [
    {
      id: 'v1',
      aroma: 'Bisküvi',
      is_available: true,
      size: { gram: 400, pieces: 1, total_services: 16 },
      photo_src: aromaAImg,
      price: {
        profit: null,
        total_price: 549,
        discounted_price: null,
        price_per_servings: 31.31,
        discount_percentage: null,
      },
    },
    {
      id: 'v2',
      aroma: 'Bisküvi',
      is_available: true,
      size: { gram: 1600, pieces: 2, total_services: 128 },
      photo_src: aromaAImg,
      price: {
        profit: 199,
        total_price: 3398,
        discounted_price: 3199,
        price_per_servings: 26.55,
        discount_percentage: 6,
      },
    },
    {
      id: 'v3',
      aroma: 'Çikolata',
      is_available: true,
      size: { gram: 400, pieces: 1, total_services: 16 },
      photo_src: aromaBImg,
      price: {
        profit: null,
        total_price: 549,
        discounted_price: null,
        price_per_servings: 31.31,
        discount_percentage: null,
      },
    },
  ],
  comment_count: 128,
  average_star: 4.3,
  explanation: {
    usage:
      'Antrenman sonrası ve sabah uyandığında su veya süt ile karıştırarak tüketilmesini öneririz.',
    features: 'Yüksek proteinli beslenmek spor hedeflerine ulaşmanı destekler.',
    description: 'Biyoyararlanılığı ve hızlı sindirimi sayesinde popüler bir protein kaynağıdır.',
    nutritional_content: {
      ingredients: [{ aroma: 'Bisküvi', value: 'Örnek içerik' }],
    },
  },
}

