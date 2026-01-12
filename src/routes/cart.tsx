import Cart from '@/components/pages/cart/main'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/cart')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><Cart /></div>
}
