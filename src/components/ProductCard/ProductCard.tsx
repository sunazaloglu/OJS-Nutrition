import { Link } from 'react-router-dom'
import type { PriceInfo } from '../../types/product'
import { formatPerServingLine, formatTry } from '../../utils/format'
import { StarRating } from './StarRating'

type ProductCardProps = {
  slug: string
  name: string
  photoSrc: string
  shortExplanation: string
  commentCount: number
  averageStar: number
  priceInfo: PriceInfo
}

export function ProductCard({
  slug,
  name,
  photoSrc,
  shortExplanation,
  commentCount,
  averageStar,
  priceInfo,
}: ProductCardProps) {
  const hasDiscount =
    priceInfo.discounted_price !== null && priceInfo.discount_percentage !== null

  return (
    <div className="w-full group relative rounded-2xl border border-white/10 bg-white/5 p-3 shadow-sm transition hover:border-white/20">
      {hasDiscount ? (
        <div className="absolute right-3 top-3 rounded-full bg-rose-500/90 px-2 py-1 text-[11px] font-semibold text-white">
          %{priceInfo.discount_percentage}
        </div>
      ) : null}

      <Link to={`/urunler/${slug}`} className="block">
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white/5 p-1">
          <img
            src={photoSrc}
            alt={name}
            className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>

        <div className="mt-3 space-y-2">
          <div className="text-sm font-bold tracking-wide text-white">{name}</div>
          <div className="line-clamp-2 text-xs leading-5 text-white/70">
            {shortExplanation}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <StarRating averageStar={averageStar} />
            <div className="shrink-0 text-xs text-white/60">
              ({commentCount})
            </div>
          </div>

          <div className="flex items-end justify-between gap-3 pt-1">
            <div className="space-y-0.5">
              {hasDiscount ? (
                <>
                  <div className="text-lg font-extrabold text-white">
                    {formatTry(priceInfo.discounted_price!)}
                  </div>
                  <div className="text-[11px] text-white/45">
                    <span className="inline-flex items-center gap-1">
                      <span className="line-through">
                        {formatTry(priceInfo.total_price)}
                      </span>
                      <span className="text-emerald-300/90">
                        ({priceInfo.discount_percentage}%)
                      </span>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-lg font-extrabold text-white">
                    {formatTry(priceInfo.total_price)}
                  </div>
                  <div className="text-[11px] text-white/45">
                    {formatTry(priceInfo.total_price)}
                  </div>
                </>
              )}
            </div>

            <div className="text-right text-[11px] text-white/55">
              <div>{formatPerServingLine(priceInfo.price_per_servings)}</div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}

