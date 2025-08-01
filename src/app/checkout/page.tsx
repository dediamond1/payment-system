'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { BackButton } from '@/components/checkout/BackButton';
import { ContactInformationForm } from '@/components/checkout/ContactInformationForm';
import { ShippingAddressForm } from '@/components/checkout/ShippingAddressForm';
import { ShippingOptions } from '@/components/checkout/ShippingOptions';
import PaymentSection  from '@/components/checkout/PaymentSection';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { sumUpCheckout } from '@/lib/sumup/checkout';


interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

const CheckoutPage: React.FC = () => {
  const { state, clearCart } = useCart();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);
  const [checkoutId, setCheckoutId] = useState<string | null>(null);
  const [formErrors, setFormErrors] = useState<Partial<CheckoutForm>>({});

  const [formData, setFormData] = useState<CheckoutForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'SE',
  });

  const subtotal = state.total;
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Redirect if cart is empty
  useEffect(() => {
    if (state.items.length === 0) {
      router.push('/cart');
    }
  }, [state.items.length, router]);

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<CheckoutForm> = {};
    if (!formData.firstName) errors.firstName = 'Required';
    if (!formData.lastName) errors.lastName = 'Required';
    if (!formData.email) errors.email = 'Required';
    if (!formData.phone) errors.phone = 'Required';
    if (!formData.address) errors.address = 'Required';
    if (!formData.city) errors.city = 'Required';
    if (!formData.zipCode) errors.zipCode = 'Required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };


  const createCheckout = async () => {
    setIsLoading(true);
    try {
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
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || 'Failed to create checkout');
      }

      const data = await response.json();
      if (!data.id) {
        throw new Error('No checkout ID returned');
      }
      setCheckoutId(data.id);
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Failed to initialize payment. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };


  const handlePaymentSuccess = async (body: any) => {
    try {
      // Verify payment with backend
      const response = await fetch('/api/checkout', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          checkoutId: checkoutId,
          paymentData: body,
        }),
      });

      if (!response.ok) {
        throw new Error('Payment verification failed');
      }

      clearCart();
      router.push('/order-success');
    } catch (error) {
      console.error('Order completion error:', error);
      toast.error('Failed to complete order. Please contact support.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePayment = async (cardDetails: {
    cardHolderName: string;
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
    saveForFuturePayments: boolean;
  }) => {
    setIsLoading(true);
    try {
      if (!checkoutId) {
        throw new Error('Checkout ID is required');
      }
      

      const paymentData = {
        card: {
          name: cardDetails.cardHolderName,
          number: cardDetails.cardNumber.replace(/\s/g, ''),
          expiry_month: cardDetails.expiryMonth,
          expiry_year: cardDetails.expiryYear,
          cvv: cardDetails.cvv
        },
        save_card: cardDetails.saveForFuturePayments
      };
      
      const paymentResult = await sumUpCheckout.completeCheckout(checkoutId, paymentData);
      await handlePaymentSuccess(paymentResult);
    } catch (error) {
      console.error('Payment error:', error);
      toast.error('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    try {
      await createCheckout();
      toast.success('Checkout ready - proceed to payment');
    } catch (error) {
      toast.error('Failed to initialize checkout');
      setIsLoading(false);
    }
  };

  if (state.items.length === 0) {
    return null;
  }else{
    return(
        <div className="container mx-auto px-4 py-8">
      <BackButton />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Secure Checkout</h1>
          <p className="text-muted-foreground">
            Complete your order securely and safely
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <ContactInformationForm
                formData={formData}
                formErrors={formErrors}
                onInputChange={handleInputChange}
              />
              <ShippingAddressForm
                formData={formData}
                formErrors={formErrors}
                onInputChange={handleInputChange}
              />
              <ShippingOptions shipping={shipping} />
              <PaymentSection
                checkoutId={checkoutId}
                isLoading={isLoading}
                onPaymentSubmit={handlePayment}
              />
            </div>
            <div>
              <OrderSummary
                items={state.items}
                subtotal={subtotal}
                shipping={shipping}
                tax={tax}
                total={total}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
    )
  }

  
};

export default CheckoutPage;
