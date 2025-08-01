import { sumUpAuth } from './auth'
import type { CheckoutRequest, CheckoutResponse } from './types'

class SumUpCheckoutService {
  async createCheckout(checkoutData: CheckoutRequest): Promise<CheckoutResponse> {
    const token = await sumUpAuth.getAccessToken()
    console.log(token)

    const payload = {
      ...checkoutData,
      pay_to_email: process.env.SUMUP_EMAIL
    }
    delete payload.merchant_code

    const response = await fetch('https://api.sumup.com/v0.1/checkouts', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (!response.ok) {
      const errorData = await response.text()
      console.error('SumUp API Error:', errorData)
      throw new Error(`Checkout creation failed: ${response.statusText} - ${errorData}`)
    }

    return response.json()
  }

  async completeCheckout(
    checkoutId: string, 
    paymentData: { token?: string } | { card: any }
  ): Promise<CheckoutResponse> {
    const token = await sumUpAuth.getAccessToken()

    const response = await fetch(
      `https://api.sumup.com/v0.1/checkouts/${checkoutId}`, 
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          payment_type: 'card',
          ...paymentData
        })
      }
    )

    if (!response.ok) {
      throw new Error(`Checkout completion failed: ${response.statusText}`)
    }

    return response.json()
  }
}

export const sumUpCheckout = new SumUpCheckoutService()
