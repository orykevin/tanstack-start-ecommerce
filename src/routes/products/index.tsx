import ProductList from '@/components/pages/product-lists/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ProductList />
}
