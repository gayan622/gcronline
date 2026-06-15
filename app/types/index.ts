// ─── API Response wrapper ──────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T
  message?: string
  meta?: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

// ─── Blog / Projects ──────────────────────────────────────────────────────────

export interface Project {
  id: number
  title: string
  slug: string
  short_description: string
  description: string        // HTML
  screenshot: string         // URL
  live_url: string
  technologies: string[]
  category: string
  client?: string
  year?: string
  featured: boolean
  sort_order: number
  created_at: string
  updated_at: string
}

// ─── Shop ─────────────────────────────────────────────────────────────────────

export interface Category {
  id: number
  name: string
  slug: string
  description?: string
  image?: string
}

export interface Manufacturer {
  id: number
  name: string
  slug: string
  logo?: string
  website?: string
}

export interface Product {
  id: number
  name: string
  slug: string
  short_description: string
  description: string
  price: number
  sale_price: number | null
  discount_percent: number
  stock: number
  image: string
  images: string[]
  category: Category
  manufacturer?: Manufacturer
  sku: string
  featured: boolean
  is_active: boolean
}

// ─── Cart ─────────────────────────────────────────────────────────────────────

export interface CartItem {
  id: number
  name: string
  slug: string
  price: number
  discountedPrice: number
  qty: number
  image?: string
}

// ─── Coupon ───────────────────────────────────────────────────────────────────

export interface Coupon {
  id: number
  code: string
  discount_type: 'percent' | 'fixed'
  discount_percent: number
  discount_amount: number
  min_order: number
  max_uses: number
  used_count: number
  expires_at: string | null
  is_active: boolean
}

// ─── Order ────────────────────────────────────────────────────────────────────

export type OrderStatus = 'pending' | 'processing' | 'paid' | 'shipped' | 'completed' | 'cancelled' | 'refunded'

export interface OrderItem {
  id: number
  product: Product
  qty: number
  price: number
  total: number
}

export interface Order {
  id: number
  order_number: string
  status: OrderStatus
  items: OrderItem[]
  subtotal: number
  discount: number
  total: number
  coupon_code?: string
  customer_name: string
  customer_email: string
  customer_phone: string
  customer_address: string
  customer_city: string
  payhere_order_id?: string
  payment_status: 'pending' | 'paid' | 'failed'
  notes?: string
  created_at: string
  updated_at: string
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface ContactForm {
  name: string
  email: string
  subject?: string
  message: string
}

// ─── SEO ──────────────────────────────────────────────────────────────────────

export interface SeoSettings {
  page: string
  title: string
  description: string
  keywords: string
  og_image?: string
}
