import { useLoaderData } from 'react-router-dom'
import type { ProductSummary } from '../types/product'
import { ProductCard } from '../components/ProductCard/ProductCard'
import { bestSellersDummy } from '../dummydata/bestSellers'

type ProductsLoaderData = {
  products: ProductSummary[]
}

export function ProductsPage() {
  const data = useLoaderData() as ProductsLoaderData
  const products = data?.products?.length ? data.products : bestSellersDummy

  return (
    <section className="px-4 pb-10 pt-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5">
          <h1 className="text-xl font-extrabold tracking-tight text-white">
            Tüm Ürünler
          </h1>
          <div className="mt-1 text-xs text-white/55">
            Kategori filtreleri yakında gelecek.
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              slug={p.slug}
              name={p.name}
              photoSrc={p.photo_src}
              shortExplanation={p.short_explanation}
              commentCount={p.comment_count}
              averageStar={p.average_star}
              priceInfo={p.price_info}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

