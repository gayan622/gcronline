'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ShoppingCart, Plus, Minus, Trash2, Tag, ArrowRight, X, Package } from 'lucide-react'
import toast from 'react-hot-toast'
import { useCartStore } from '@/store/cartStore'
import { shopApi, orderApi } from '@/lib/api'
import { initiatePayHerePayment } from '@/lib/payhere'

// ─── Types ─────────────────────────────────────────────────────────────────────
interface Product {
  id: number
  name: string
  slug: string
  short_description: string
  price: number
  sale_price: number | null
  discount_percent: number
  stock: number
  image: string
  category: { name: string }
  manufacturer?: { name: string }
  emoji: string
  gradient: string
}

// ─── Static fallback products ──────────────────────────────────────────────────
const STATIC_PRODUCTS: Product[] = [
  { id: 1, slug: 'business-website-template', name: 'Business Website Template', short_description: 'Responsive Next.js template for corporate and small business sites.', price: 5000, sale_price: 3500, discount_percent: 30, stock: 99, image: '', category: { name: 'Templates' }, emoji: '📦', gradient: 'from-violet-500 to-purple-600' },
  { id: 2, slug: 'admin-dashboard-ui-kit', name: 'Admin Dashboard UI Kit', short_description: 'Complete React admin panel with 30+ components, charts, and dark mode.', price: 8000, sale_price: 5500, discount_percent: 31, stock: 99, image: '', category: { name: 'UI Kits' }, emoji: '🎨', gradient: 'from-blue-500 to-cyan-500' },
  { id: 3, slug: 'mobile-app-starter', name: 'Android App Starter Kit', short_description: 'Production-ready Android boilerplate with auth, API client, and navigation.', price: 4200, sale_price: null, discount_percent: 0, stock: 99, image: '', category: { name: 'Mobile' }, emoji: '📱', gradient: 'from-emerald-500 to-teal-500' },
  { id: 4, slug: 'laravel-api-boilerplate', name: 'Laravel API Boilerplate', short_description: 'Laravel 11 REST API starter with Sanctum auth, roles, and CI/CD config.', price: 6000, sale_price: null, discount_percent: 0, stock: 99, image: '', category: { name: 'Backend' }, emoji: '🔧', gradient: 'from-red-500 to-orange-500' },
  { id: 5, slug: 'ecommerce-starter', name: 'E-Commerce Full Stack', short_description: 'Next.js + Laravel shop with cart, coupons, and PayHere integration.', price: 12000, sale_price: 9000, discount_percent: 25, stock: 99, image: '', category: { name: 'Full Stack' }, emoji: '🛒', gradient: 'from-pink-500 to-rose-500' },
  { id: 6, slug: 'seo-landing-template', name: 'SEO Landing Page Template', short_description: 'High-converting landing page with structured data and Core Web Vitals optimised.', price: 3500, sale_price: null, discount_percent: 0, stock: 99, image: '', category: { name: 'Templates' }, emoji: '🚀', gradient: 'from-amber-500 to-yellow-500' },
]

// ─── Cart Drawer ──────────────────────────────────────────────────────────────
function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, updateQty, removeItem, total, subtotal, discountAmount,
          couponCode, couponApplied, couponDiscount, applyCoupon, removeCoupon, clearCart } = useCartStore()
  const [couponInput, setCouponInput] = useState('')
  const [couponLoading, setCouponLoading] = useState(false)
  const [checkoutLoading, setCheckoutLoading] = useState(false)

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return
    setCouponLoading(true)
    try {
      const res: any = await shopApi.validateCoupon(couponInput.trim())
      applyCoupon(couponInput.toUpperCase(), res.data.discount_percent)
      toast.success(`${res.data.discount_percent}% discount applied!`)
    } catch (e: any) {
      toast.error(e.message || 'Invalid coupon code')
    } finally {
      setCouponLoading(false)
    }
  }

  const handleCheckout = async () => {
    if (!items.length) return
    setCheckoutLoading(true)

    try {
      // 1. Create order in Laravel → get order ID + PayHere hash
      const orderRes: any = await orderApi.create({
        items: items.map(i => ({ product_id: i.id, qty: i.qty, price: i.discountedPrice })),
        coupon_code: couponCode,
        total: total(),
        customer: { first_name: '', last_name: '', email: '', phone: '', address: '', city: '' },
      })

      const { order_id, hash, customer } = orderRes.data

      // 2. Initiate PayHere payment
      await initiatePayHerePayment({
        orderId: order_id,
        amount: total(),
        itemDescription: items.map(i => i.name).join(', '),
        hash,
        customer,
        onCompleted: (id) => {
          toast.success('Payment successful! Order #' + id)
          clearCart()
          onClose()
        },
        onDismissed: () => toast('Payment cancelled'),
        onError: (err) => toast.error('Payment failed: ' + err),
      })
    } catch (e: any) {
      toast.error(e.message || 'Checkout failed')
    } finally {
      setCheckoutLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div className="flex-1 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Drawer */}
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-navy-50">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-navy-900" />
            <h2 className="font-display text-lg font-bold text-navy-900">Cart</h2>
            <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-900 text-xs font-bold flex items-center justify-center">
              {items.reduce((s, i) => s + i.qty, 0)}
            </span>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-navy-50 flex items-center justify-center transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <Package size={40} className="mx-auto text-slate-muted mb-3" />
              <p className="text-slate-muted text-sm">Your cart is empty</p>
            </div>
          ) : items.map(item => (
            <div key={item.id} className="flex gap-3 p-3 rounded-xl border border-navy-50">
              <div className={`w-14 h-14 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-xl flex-shrink-0`}>
                📦
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-navy-900 truncate">{item.name}</p>
                <p className="text-gold-600 font-bold text-sm mt-0.5">
                  LKR {(item.discountedPrice * item.qty).toLocaleString()}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 rounded-md bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition-colors">
                    <Minus size={11} />
                  </button>
                  <span className="text-sm font-medium w-5 text-center">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 rounded-md bg-navy-50 flex items-center justify-center hover:bg-navy-100 transition-colors">
                    <Plus size={11} />
                  </button>
                  <button onClick={() => removeItem(item.id)} className="ml-auto w-6 h-6 rounded-md text-red-400 hover:bg-red-50 flex items-center justify-center transition-colors">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-navy-50 space-y-4">
            {/* Coupon */}
            {couponApplied ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-green-50 border border-green-200">
                <div className="flex items-center gap-2">
                  <Tag size={13} className="text-green-600" />
                  <span className="text-sm font-medium text-green-700">{couponCode} — {couponDiscount}% off</span>
                </div>
                <button onClick={removeCoupon} className="text-green-600 hover:text-green-800">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Coupon code"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value.toUpperCase())}
                  onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                  className="input-field flex-1 py-2 text-sm"
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={couponLoading}
                  className="px-4 py-2 rounded-xl bg-navy-50 text-navy-900 text-sm font-medium hover:bg-navy-100 transition-colors disabled:opacity-50"
                >
                  {couponLoading ? '…' : 'Apply'}
                </button>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-muted">
                <span>Subtotal</span>
                <span>LKR {subtotal().toLocaleString()}</span>
              </div>
              {discountAmount() > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>− LKR {discountAmount().toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-navy-900 text-base pt-2 border-t border-navy-50">
                <span>Total</span>
                <span className="text-gold-600">LKR {total().toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout */}
            <button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="btn-primary w-full justify-center disabled:opacity-60"
            >
              {checkoutLoading ? 'Processing…' : <>Pay with PayHere <ArrowRight size={15} /></>}
            </button>
            <p className="text-center text-xs text-slate-muted">
              Secured by PayHere 🔒 — Sri Lanka&apos;s trusted payment gateway
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Main Shop Page ───────────────────────────────────────────────────────────
export default function ShopPage() {
  const [products, setProducts]     = useState<Product[]>(STATIC_PRODUCTS)
  const [category, setCategory]     = useState('All')
  const [cartOpen, setCartOpen]     = useState(false)
  const { addItem, totalItems }     = useCartStore()

  const allCategories = ['All', ...Array.from(new Set(STATIC_PRODUCTS.map(p => p.category.name)))]

  useEffect(() => {
    shopApi.getProducts()
      .then((res: any) => { if (res?.data?.length) setProducts(res.data) })
      .catch(() => {})
  }, [])

  const filtered = category === 'All'
    ? products
    : products.filter(p => p.category.name === category)

  const handleAddToCart = (p: Product) => {
    addItem({
      id: p.id, name: p.name, slug: p.slug,
      price: p.price,
      discountedPrice: p.sale_price ?? p.price,
      image: p.image,
    })
    toast.success(`${p.name} added to cart`)
  }

  const cartCount = totalItems()

  return (
    <div className="pt-16 min-h-screen bg-[#0f1b2d] ">
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Hero */}
      <div className="bg-hero-gradient py-20 px-6">
        <div className="max-w-6xl mx-auto flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-gold-500 uppercase tracking-widest mb-3">Digital products</p>
            <h1 className="font-display text-5xl font-bold text-white mb-4">Shop</h1>
            <div className="gold-divider" />
            <p className="text-slate-DEFAULT max-w-lg">
              Templates, UI kits, and boilerplates to kickstart your next project.
            </p>
          </div>
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold-500/15 border border-gold-500/30 text-gold-300 text-sm font-medium hover:bg-gold-500/25 transition-colors"
          >
            <ShoppingCart size={16} />
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gold-500 text-navy-900 text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12  text-black/80">
        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {allCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? 'bg-gold-500 text-navy-900'
                  : 'bg-white text-slate-muted border border-navy-50 hover:border-gold-300/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(product => {
            const displayPrice = product.sale_price ?? product.price
            return (
              <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className={`relative h-44 bg-gradient-to-br ${product.gradient} flex items-center justify-center`}>
                  {product.image ? (
                    <Image 
                    src={product.image.startsWith('http') ? product.image : `/${product.image}`}
                    alt={product.name} fill className="object-cover" />
                  ) : (
                    <span className="text-6xl select-none">{product.emoji}</span>
                  )}
                  {product.discount_percent > 0 && (
                    <span className="absolute top-3 left-3 px-2 py-1 rounded-full bg-red-500 text-white text-[11px] font-bold">
                      −{product.discount_percent}%
                    </span>
                  )}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/25 text-white text-[11px] font-medium backdrop-blur-sm">
                    {product.category.name}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h2 className="font-display text-lg font-bold text-navy-900 mb-2">{product.name}</h2>
                  <p className="text-sm text-slate-muted leading-relaxed mb-4 flex-1">{product.short_description}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      {product.sale_price && (
                        <span className="text-xs text-slate-muted line-through mr-1.5">
                          LKR {product.price.toLocaleString()}
                        </span>
                      )}
                      <span className="text-lg font-bold text-gold-600">
                        LKR {displayPrice.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-navy-900 text-gold-300 text-sm font-medium hover:bg-navy-800 transition-colors"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
