import { createBrowserRouter } from 'react-router-dom'
import { SiteLayout } from '../components/layout/SiteLayout'
import { HomePage } from '../pages/HomePage'
import { ProductsPage } from '../pages/ProductsPage'
import { ProductDetailPage } from '../pages/ProductDetailPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { RouteErrorPage } from '../pages/RouteErrorPage'
import { PageLoading } from '../components/layout/PageLoading'
import { getBestSellers, getProductBySlug } from '../lib/api'
import { getAllProducts } from '../lib/products'
import { bestSellersDummy } from '../dummydata/bestSellers'
import { productDetailDummy } from '../dummydata/productDetail'

function getPageFromRequest(request: Request) {
  const url = new URL(request.url)
  const pageRaw = url.searchParams.get('page')
  const pageNum = pageRaw ? Number(pageRaw) : 1
  return Number.isFinite(pageNum) && pageNum > 0 ? Math.floor(pageNum) : 1
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    // İlk yüklemede loader'lar beklenirken boş ekran yerine yükleniyor göster
    HydrateFallback: PageLoading,
    // NotFoundPage değil: loader/render hatalarını maskelemesin
    errorElement: <RouteErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: async () => {
          try {
            const products = await getBestSellers()
            return { products }
          } catch {
            return { products: bestSellersDummy }
          }
        },
      },
      {
        path: 'urunler',
        element: <ProductsPage />,
        loader: async ({ request }) => {
          const page = getPageFromRequest(request)
          try {
            const { products } = await getAllProducts(page)
            return { products }
          } catch {
            return { products: bestSellersDummy }
          }
        },
      },
      {
        path: 'urunler/:productSlug',
        element: <ProductDetailPage />,
        loader: async ({ params }) => {
          const productSlug = params.productSlug ?? ''
          try {
            const product = await getProductBySlug(productSlug)
            return { product }
          } catch {
            return { product: productDetailDummy }
          }
        },
      },
      // Catch-all layout altında: `/` ile çakışmaz, bilinmeyen path'ler için 404
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

