import { Suspense } from 'react'
import OrderSuccessContent from '@/components/OrderSuccessContent'

export const dynamic = 'force-dynamic'

export default function Page() {
  return (
    <Suspense fallback={<div className="text-center p-10">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  )
}