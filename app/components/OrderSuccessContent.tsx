'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Download, ArrowRight } from 'lucide-react'

export default function OrderSuccessContent() {
  const params  = useSearchParams()
  const orderId = params.get('order')

  return (
    <div className="pt-16 min-h-screen bg-[#0f1b2d] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-3xl p-10 shadow-card-hover">

          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} className="text-green-500" />
          </div>

          <h1 className="font-display text-3xl font-bold text-navy-900 mb-3">
            Payment Successful!
          </h1>

          <p className="text-slate-muted text-sm mb-6">
            Thank you for your purchase. Your order has been confirmed.
          </p>

          {orderId && (
            <div className="bg-[#0f1b2d] rounded-xl p-4 mb-6">
              <p className="text-xs text-slate-muted mb-1">Order ID</p>
              <p className="font-mono text-sm font-bold text-navy-900">
                #{orderId}
              </p>
            </div>
          )}

          <div className="space-y-3">
            {orderId && (
              <a
                href={`${process.env.NEXT_PUBLIC_API_URL}/orders/${orderId}/invoice`}
                target="_blank"
                className="btn-secondary w-full justify-center"
              >
                <Download size={15} /> Download Invoice
              </a>
            )}

            <Link href="/shop" className="btn-primary w-full justify-center">
              Continue Shopping <ArrowRight size={15} />
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}