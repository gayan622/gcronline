/**
 * PayHere (Sri Lanka) integration utility
 * Docs: https://support.payhere.lk/api-&-mobile-sdk/payhere-checkout
 *
 * IMPORTANT: The hash must be generated server-side via your Laravel backend.
 * Never compute the MD5 hash on the frontend — it would expose your secret.
 */

declare global {
  interface Window {
    payhere: {
      startPayment: (payment: PayHerePayment) => void
      onCompleted: (orderId: string) => void
      onDismissed: () => void
      onError: (error: string) => void
    }
  }
}

export interface PayHerePayment {
  sandbox:     boolean
  merchant_id: string
  return_url:  string
  cancel_url:  string
  notify_url:  string
  order_id:    string
  items:        string
  amount:       string     // formatted to 2 decimal places
  currency:     string     // "LKR"
  hash:         string     // generated server-side
  first_name:   string
  last_name:    string
  email:        string
  phone:        string
  address:      string
  city:         string
  country:      string
}

/**
 * Load the PayHere JS SDK dynamically (only once).
 */
export function loadPayHereSDK(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject()
    if (window.payhere) return resolve()

    const script = document.createElement('script')
    script.src =
      process.env.NEXT_PUBLIC_PAYHERE_MODE === 'sandbox'
        ? 'https://www.payhere.lk/lib/payhere.js'
        : 'https://www.payhere.lk/lib/payhere.js'
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Failed to load PayHere SDK'))
    document.head.appendChild(script)
  })
}

export interface InitiatePaymentOptions {
  orderId: string
  amount: number         // LKR total
  itemDescription: string
  hash: string           // from Laravel backend
  customer: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
  }
  onCompleted: (orderId: string) => void
  onDismissed: () => void
  onError: (error: string) => void
}

export async function initiatePayHerePayment(opts: InitiatePaymentOptions) {
  await loadPayHereSDK()

  const sandbox = process.env.NEXT_PUBLIC_PAYHERE_MODE !== 'production'
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const payment: PayHerePayment = {
    sandbox,
    merchant_id:  process.env.NEXT_PUBLIC_PAYHERE_MERCHANT_ID || '',
    return_url:   `${baseUrl}/shop/order-success?order=${opts.orderId}`,
    cancel_url:   `${baseUrl}/shop/cart`,
    notify_url:   `${process.env.NEXT_PUBLIC_API_URL}/payhere/notify`,
    order_id:     opts.orderId,
    items:        opts.itemDescription,
    amount:       opts.amount.toFixed(2),
    currency:     'LKR',
    hash:         opts.hash,
    first_name:   opts.customer.firstName,
    last_name:    opts.customer.lastName,
    email:        opts.customer.email,
    phone:        opts.customer.phone,
    address:      opts.customer.address,
    city:         opts.customer.city,
    country:      'Sri Lanka',
  }

  window.payhere.onCompleted = opts.onCompleted
  window.payhere.onDismissed = opts.onDismissed
  window.payhere.onError     = opts.onError

  window.payhere.startPayment(payment)
}
