import ProductDetail from '@/components/pages/product-detail/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/$slug')({
  component: RouteComponent,

})

function RouteComponent() {
  const { slug } = Route.useParams()
  console.log(slug)
  return <div>
    <ProductDetail />
  </div>
}
