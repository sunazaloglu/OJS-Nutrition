import type { ProductSummary } from '../types/product'

import wheyPhoto from '@assets/milk-protein-d7add9a5-8742-4daa-9b99-36544a3bb6c9.png'
import creatinePhoto from '@assets/mass-gainer-c58a5e46-24d5-4ebb-8261-a71d06d2c954.png'
import preWorkoutPhoto from '@assets/s-htp-947102a7-690e-4a9a-b370-66835bde2866.png'
import creamOfRicePhoto from '@assets/brocoli-19bc3d40-9e9f-47d1-9edd-e2f903269600.png'

export const bestSellersDummy: ProductSummary[] = [
  {
    id: 'whey',
    name: 'WHEY PROTEIN',
    slug: 'whey-protein',
    short_explanation: 'EN SAF WHEY',
    photo_src: wheyPhoto,
    comment_count: 128,
    average_star: 4,
    price_info: {
      profit: null,
      total_price: 549,
      discounted_price: 499,
      price_per_servings: 31.31,
      discount_percentage: 9,
    },
  },
  {
    id: 'creatine',
    name: 'CREATINE',
    slug: 'creatine',
    short_explanation: 'EN POPÜLER SPORCU TAKVİYESİ',
    photo_src: creatinePhoto,
    comment_count: 82,
    average_star: 5,
    price_info: {
      profit: null,
      total_price: 239,
      discounted_price: 199,
      price_per_servings: 5.97,
      discount_percentage: 16,
    },
  },
  {
    id: 'preworkout',
    name: 'PRE-WORKOUT SUPREME',
    slug: 'preworkout',
    short_explanation: 'ANTRENMAN ÖNCESİ TAKVİYESİ',
    photo_src: preWorkoutPhoto,
    comment_count: 64,
    average_star: 4,
    price_info: {
      profit: null,
      total_price: 399,
      discounted_price: null,
      price_per_servings: 19.95,
      discount_percentage: null,
    },
  },
  {
    id: 'cream-of-rice',
    name: 'CREAM OF RICE',
    slug: 'cream-of-rice',
    short_explanation: 'EN LEZZETLİ PİRİNÇ KREMASI',
    photo_src: creamOfRicePhoto,
    comment_count: 53,
    average_star: 3,
    price_info: {
      profit: null,
      total_price: 239,
      discounted_price: null,
      price_per_servings: 11.95,
      discount_percentage: null,
    },
  },
]

