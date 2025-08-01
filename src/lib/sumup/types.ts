export interface TokenResponse {
  access_token: string
  token_type: string
  expires_in: number
}

export interface CheckoutRequest {
  checkout_reference: string
  amount: number
  currency: string
  merchant_code?: string
  pay_to_email?: string
  description?: string
  customer_id?: string
  purpose?: 'ONLINE_PAYMENT' | 'SETUP_RECURRING_PAYMENT'
}

export interface CheckoutResponse {
  id: string
  status: 'PENDING' | 'PAID' | 'FAILED'
  checkout_reference: string
  amount: number
  currency: string
  merchant_code: string
  description?: string
  date: string
  transactions: Transaction[]
}

export interface Transaction {
  id: string
  transaction_code: string
  amount: number
  vat_amount: number
  tip_amount: number
  currency: string
  timestamp: string
  status: 'SUCCESSFUL' | 'FAILED' | 'PENDING'
  payment_type: string
  entry_mode: string
  installments_count?: number
  auth_code?: string
  internal_id?: number
}

export interface Customer {
  customer_id: string
  personal_details: {
    first_name: string
    last_name: string
    email: string
    phone?: string
    birthdate?: string
    address?: {
      line1: string
      line2?: string
      city: string
      state?: string
      country: string
      postal_code: string
    }
  }
}

export interface PaymentInstrument {
  id: string
  type: 'card'
  card: {
    name: string
    last_4: string
    expiry_month: string
    expiry_year: string
  }
  created_at: string
}
