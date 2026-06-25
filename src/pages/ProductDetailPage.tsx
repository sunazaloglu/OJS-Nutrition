import { useMemo, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import type { ProductDetail, ProductVariant } from '../types/product'
import { formatPerServingLine, formatTry } from '../utils/format'

type ProductDetailLoaderData = {
  product: ProductDetail
}

function getVariantLabel(v: ProductVariant) {
  const sizeBits: string[] = []
  if (v.size.gram !== undefined) sizeBits.push(`${v.size.gram} g`)
  if (v.size.pieces !== undefined) sizeBits.push(`${v.size.pieces} adet`)
  sizeBits.push(`${v.size.total_services} servis`)
  return sizeBits.join(' · ')
}

function hasDiscount(variant: ProductVariant) {
  return (
    variant.price.discounted_price !== null && variant.price.discount_percentage !== null
  )
}

export function ProductDetailPage() {
  const data = useLoaderData() as ProductDetailLoaderData
  const product = data.product

  const allVariants = product.variants

  const aromas = useMemo(() => {
    const set = new Set(allVariants.map((v) => v.aroma))
    return Array.from(set)
  }, [allVariants])

  const [selectedAroma, setSelectedAroma] = useState<string>(() => aromas[0] ?? '')

  const variantsByAroma = useMemo(() => {
    return allVariants.filter((v) => v.aroma === selectedAroma && v.is_available)
  }, [allVariants, selectedAroma])

  const [selectedVariantId, setSelectedVariantId] = useState<string>(() => {
    return variantsByAroma[0]?.id ?? allVariants[0]?.id ?? ''
  })

  const selectedVariant = useMemo(() => {
    return allVariants.find((v) => v.id === selectedVariantId) ?? variantsByAroma[0]
  }, [allVariants, selectedVariantId, variantsByAroma])

  const tags = product.tags ?? []

  if (!selectedVariant) return null

  return (
    <section className="px-4 pb-12 pt-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white/60">
                  {product.name}
                </div>
                <h1 className="mt-1 text-2xl font-extrabold text-white">
                  {product.name}
                </h1>
              </div>
              <div className="text-right text-xs text-white/55">
                {product.comment_count} yorum
              </div>
            </div>

            <div className="mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/20 p-3">
              <img
                src={selectedVariant.photo_src}
                alt={selectedVariant.aroma}
                className="h-full w-full object-contain"
              />
            </div>

            {tags.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-semibold text-white/60">
              {product.short_explanation}
            </div>

            <div className="mt-6">
              <div className="text-sm font-bold text-white">Aroma</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {aromas.map((a) => {
                  const isActive = a === selectedAroma
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        setSelectedAroma(a)
                        const next = allVariants.find((v) => v.aroma === a && v.is_available)
                        if (next) setSelectedVariantId(next.id)
                      }}
                      className={
                        isActive
                          ? 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#070a12]'
                          : 'rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10'
                      }
                    >
                      {a}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-7">
              <div className="text-sm font-bold text-white">Boyut</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {variantsByAroma.map((v) => {
                  const isActive = v.id === selectedVariantId
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={
                        isActive
                          ? 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#070a12]'
                          : 'rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 hover:bg-white/10'
                      }
                    >
                      {getVariantLabel(v)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#070a12]/40 p-5">
              {hasDiscount(selectedVariant) ? (
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-white/60">İndirimli</div>
                    <div className="text-3xl font-black text-white">
                      {formatTry(selectedVariant.price.discounted_price!)}
                    </div>
                    <div className="mt-1 text-sm text-white/55">
                      <span className="line-through">
                        {formatTry(selectedVariant.price.total_price)}
                      </span>{' '}
                      <span className="text-emerald-300">
                        ({selectedVariant.price.discount_percentage}%)
                      </span>
                    </div>
                  </div>
                  <div className="text-right text-xs text-white/55">
                    {formatPerServingLine(selectedVariant.price.price_per_servings)}
                  </div>
                </div>
              ) : (
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-white/60">Fiyat</div>
                    <div className="text-3xl font-black text-white">
                      {formatTry(selectedVariant.price.total_price)}
                    </div>
                    <div className="mt-1 text-sm text-white/55">
                      {formatPerServingLine(selectedVariant.price.price_per_servings)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {product.explanation?.usage ? (
              <div className="mt-8">
                <div className="text-sm font-bold text-white">Kullanım</div>
                <div className="mt-2 whitespace-pre-line text-sm leading-6 text-white/70">
                  {product.explanation.usage}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

