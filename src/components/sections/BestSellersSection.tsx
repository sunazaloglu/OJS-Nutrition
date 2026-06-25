import type { ProductSummary } from '../../types/product'
import { ProductCard } from '../ProductCard/ProductCard'
import { useBlazeSlider } from '../../hooks/useBlazeSlider'

type BestSellersSectionProps = {
  products: ProductSummary[]
}

export function BestSellersSection({ products }: BestSellersSectionProps) {
  const { sliderElRef } = useBlazeSlider({
    '(min-width: 0px)': {
      slidesToShow: 1,
      slidesToScroll: 1,
      loop: false,
      draggable: true,
      enablePagination: true,
    },
    '(min-width: 640px)': {
      slidesToShow: 2,
      enablePagination: false,
    },
    '(min-width: 1024px)': {
      slidesToShow: 4,
      enablePagination: false,
    },
  })

  return (
    <section className="px-4 pb-10 pt-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-white">
            Çok Satanlar
          </h2>
          <div className="text-xs text-white/55">En çok tercih edilenler</div>
        </div>

        <div ref={sliderElRef} className="blaze-slider">
          <div className="blaze-container">
            <div className="blaze-track-container">
              <div className="blaze-track">
                {products.map((p) => (
                  <div key={p.id} className="px-0">
                    <ProductCard
                      slug={p.slug}
                      name={p.name}
                      photoSrc={p.photo_src}
                      shortExplanation={p.short_explanation}
                      commentCount={p.comment_count}
                      averageStar={p.average_star}
                      priceInfo={p.price_info}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

