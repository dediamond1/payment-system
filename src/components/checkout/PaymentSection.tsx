"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useState, ChangeEvent } from "react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface PaymentSectionProps {
  checkoutId: string | null
  isLoading: boolean
  onPaymentSubmit: (cardDetails: {
    cardHolderName: string
    cardNumber: string
    expiryMonth: string
    expiryYear: string
    cvv: string
    saveForFuturePayments: boolean
  }) => Promise<void>
}

export default function PaymentSection({ 
  checkoutId,
  isLoading,
  onPaymentSubmit 
}: PaymentSectionProps) {
  const [open, setOpen] = useState(false)
  const [cardHolderName, setCardHolderName] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expirationDate, setExpirationDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [saveForFuturePayments, setSaveForFuturePayments] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const formatCardNumber = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim()
  }

  const formatExpirationDate = (value: string) => {
    const digits = value.replace(/\D/g, '')
    if (digits.length > 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`
    }
    return digits
  }

  const handleExpirationChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpirationDate(e.target.value)
    setExpirationDate(formatted)
  }

  const handleSave = async () => {
    try {
      setIsProcessing(true)
      const [expiryMonth, expiryYear] = expirationDate.split("/")
      await onPaymentSubmit({
        cardHolderName,
        cardNumber: cardNumber.replace(/\s/g, ''),
        expiryMonth: expiryMonth || "",
        expiryYear: expiryYear || "",
        cvv,
        saveForFuturePayments,
      })
      setOpen(false)
    } catch (error) {
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          className="w-full mt-6"
          disabled={isLoading || !checkoutId}
          onClick={async (e) => {
            e.preventDefault()
            if (!checkoutId) {
              toast.error('Please complete checkout first')
              return
            }
            setOpen(true)
          }}
        >
          {isLoading ? 'Processing...' : 'Proceed to Payment'}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Payment Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Cardholder Name</Label>
            <Input
              placeholder="John Smith"
              value={cardHolderName}
              onChange={(e) => setCardHolderName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Card Number</Label>
            <Input
              placeholder="1234 5678 9012 3456"
              value={formatCardNumber(cardNumber)}
              onChange={(e) => setCardNumber(e.target.value)}
              maxLength={19}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Expiration Date</Label>
              <Input
                placeholder="MM/YY"
                value={expirationDate}
                onChange={handleExpirationChange}
                maxLength={5}
                inputMode="numeric"
                pattern="\d{2}/\d{2}"
              />
            </div>
            <div className="space-y-2">
              <Label>CVV</Label>
              <Input
                placeholder="123"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={4}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2 pt-2">
            <Switch
              id="save-card"
              checked={saveForFuturePayments}
              onCheckedChange={setSaveForFuturePayments}
            />
            <Label htmlFor="save-card">Save card for future payments</Label>
          </div>

          <Button 
            className="w-full mt-4"
            onClick={handleSave}
            disabled={isProcessing}
          >
            {isProcessing ? 'Processing...' : 'Complete Payment'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
