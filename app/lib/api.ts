import axios from 'axios'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 15000,
})

// Request interceptor — attach auth token if present
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Response interceptor — unwrap data, handle errors
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.message ||
      'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

// ─── Blog / Projects ────────────────────────────────────────────────────────

export const blogApi = {
  getAll:   (params?: Record<string, unknown>) => api.get('/projects', { params }),
  getOne:   (slug: string) => api.get(`/projects/${slug}`),
  getFeatured: ()          => api.get('/projects/featured'),
}

// ─── Shop ───────────────────────────────────────────────────────────────────

export const shopApi = {
  getProducts:   (params?: Record<string, unknown>) => api.get('/products', { params }),
  getProduct:    (slug: string)  => api.get(`/products/${slug}`),
  getCategories: ()              => api.get('/categories'),
  validateCoupon:(code: string)  => api.post('/coupons/validate', { code }),
}

// ─── Orders ─────────────────────────────────────────────────────────────────

export const orderApi = {
  create:     (data: unknown) => api.post('/orders', data),
  getOne:     (id: string)    => api.get(`/orders/${id}`),
  getInvoice: (id: string)    => api.get(`/orders/${id}/invoice`),
}

// ─── Contact ────────────────────────────────────────────────────────────────

export const contactApi = {
  send: (data: unknown) => api.post('/contact', data),
}

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const seoApi = {
  getPage: (page: string) => api.get(`/seo/${page}`),
}
