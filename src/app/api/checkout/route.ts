import { sumUpCheckout } from '@/lib/sumup/checkout'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const checkoutData = await request.json()
    const result = await sumUpCheckout.createCheckout(checkoutData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const { checkoutId, paymentData } = await request.json()
    const result = await sumUpCheckout.completeCheckout(checkoutId, paymentData)
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
