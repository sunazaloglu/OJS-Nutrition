import type { ProductSummary } from '../types/product'
import heroImg from '@assets/OJS_nutrition_slider_banner_web-5449795d-e5cf-4857-a968-8556961f59b7.png'
import { bestSellersDummy } from '../dummydata/bestSellers'
import { BestSellersSection } from '../components/sections/BestSellersSection'
import { useLoaderData } from 'react-router-dom'

type HomeLoaderData = {
  products: ProductSummary[]
}

export function HomePage() {
  const data = useLoaderData() as HomeLoaderData
  const products = data?.products?.length ? data.products : bestSellersDummy

  return (
    <div>
      <div className="px-4 pt-6">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <img
            src={heroImg}
            alt="OJS Nutrition"
            className="h-[220px] w-full object-cover sm:h-[280px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070a12]/90 via-[#070a12]/25 to-transparent" />
          <div className="absolute left-6 top-1/2 -translate-y-1/2">
            <div className="text-sm font-semibold text-white/70">
              Performansını destekle
            </div>
            <div className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              OJS Nutrition
            </div>
            <div className="mt-2 max-w-[420px] text-sm text-white/70">
              Protein, amino asit ve fonksiyonel ürünlerle hedeflerine yaklaş.
            </div>
          </div>
        </div>
      </div>

      <BestSellersSection products={products} />
    </div>
  )
}

