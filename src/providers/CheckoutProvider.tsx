'use client'

import { createContext, useContext, useState, useCallback } from 'react'
import { toast } from 'sonner'
import { useCart } from '@/context/CartContext'

interface CheckoutContextType {
  checkoutId: string | null
  isLoading: boolean
  error: string | null
  createCheckout: (formData: any) => Promise<void>
  completePayment: (paymentData: any) => Promise<boolean>
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined)

export function CheckoutProvider({ children }: { children: React.ReactNode }) {
  const { state, clearCart } = useCart()
  const [checkoutId, setCheckoutId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createCheckout = useCallback(async (formData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      const subtotal = state.total
      const shipping = subtotal > 100 ? 0 : 9.99
      const tax = subtotal * 0.08
      const total = subtotal + shipping + tax

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkout_reference: `ORDER-${Date.now()}`,
          amount: total.toFixed(2),
          currency: 'SEK',
          description: `Order from ${formData.firstName} ${formData.lastName}`,
          customer: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone: formData.phone,
          },
          shipping_address: {
            address_line1: formData.address,
            city: formData.city,
            state: formData.state,
            postal_code: formData.zipCode,
            country: formData.country,
          },
          merchant_code: process.env.NEXT_PUBLIC_SUMUP_MERCHANT_CODE,
          return_url: `${window.location.origin}/order-success`,
          redirect_url: `${window.location.origin}/order-success`,
        }),
      })

      if (!response.ok) throw new Error('Failed to create checkout')
      
      const data = await response.json()
      if (!data.id) throw new Error('No checkout ID returned')
      
      setCheckoutId(data.id)
      toast.success('Checkout ready - proceed to payment')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      toast.error('Failed to create checkout')
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [state.total])

  const completePayment = useCallback(async (paymentData: any) => {
    setIsLoading(true)
    try {
      if (!checkoutId) throw new Error('No active checkout')
      
      const response = await fetch('/api/checkout', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkoutId,
          paymentData,
        }),
      })

      if (!response.ok) throw new Error('Payment verification failed')
      
      clearCart()
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed')
      toast.error('Payment failed. Please try again.')
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [checkoutId, clearCart])

  return (
    <CheckoutContext.Provider
      value={{
        checkoutId,
        isLoading,
        error,
        createCheckout,
        completePayment,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  )
}

export function useCheckout() {
  const context = useContext(CheckoutContext)
  if (!context) {
    throw new Error('useCheckout must be used within a CheckoutProvider')
  }
  return context
}
