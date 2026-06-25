# OJS Nutrition

OJS Nutrition e-ticaret sitesinin React tabanlı frontend uygulaması. Ana sayfadaki "Çok Satanlar" bölümü, tüm ürünler listesi ve aroma/boyut varyantı seçilebilen ürün detay sayfası, [OnlyJS Academy API](https://fe1111.projects.academy.onlyjs.com/api/v1)'ından beslenir.

## Özellikler

- **Çok Satanlar** — `blaze-slider` ile responsive slider (`useBlazeSlider` hook'u)
- **Tüm Ürünler** (`/urunler`) — `limit`/`offset` ile sayfalanan ürün listesi
- **Ürün Detay** (`/urunler/:slug`) — aroma ve boyut varyantı seçimi, indirimli fiyatta conditional rendering
- React Router `loader`'ları ile veriyi sayfa render olmadan önce çekme; istek başarısız olursa dummy data ile fallback
- Tailwind CSS ile masaüstü / tablet / mobil uyumlu tasarım
- Prop ile beslenen yeniden kullanılabilir component'ler (`ProductCard`, `StarRating`, layout)

## Teknolojiler

- React 19 + TypeScript
- Vite (rolldown-vite)
- React Router 7 (data router + loaders)
- Tailwind CSS
- blaze-slider
- pnpm

## Kurulum

```bash
pnpm install
pnpm dev      # geliştirme sunucusu
pnpm build    # tip kontrolü + production build
pnpm preview  # build çıktısını önizle
pnpm lint     # ESLint
```

API adresini değiştirmek için `VITE_API_BASE_URL` ortam değişkenini kullanabilirsiniz; tanımlı değilse varsayılan akademi API'sı kullanılır.

## Proje Yapısı

```
src/
├── assets/         # görseller (logo, banner, ürün/sertifika resimleri)
├── components/     # ProductCard, StarRating, layout, sections
├── dummydata/      # loader fetch başarısız olursa fallback veri
├── hooks/          # useBlazeSlider
├── lib/            # API client (api.ts) ve ürün veri katmanı (products.ts)
├── pages/          # Home, Products, ProductDetail, NotFound, RouteError
├── routes/         # React Router yapılandırması ve loader'lar
├── types/          # ürün tipleri
└── utils/          # fiyat/sayı formatlama yardımcıları
```
