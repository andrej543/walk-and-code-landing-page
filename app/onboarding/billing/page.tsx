'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, CreditCard, Tag, Check } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'
import { toast } from "sonner"

export default function BillingPage() {
  const router = useRouter()
  const { billing, setBilling } = useOnboardingStore()
  const [waiverCode, setWaiverCode] = useState('')
  const [isApplyingWaiver, setIsApplyingWaiver] = useState(false)
  const [isAddingCard, setIsAddingCard] = useState(false)

  const handleApplyWaiver = async () => {
    if (!waiverCode) return
    setIsApplyingWaiver(true)
    try {
        const res = await fetch('/api/onboarding/billing/waiver/apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: waiverCode })
        })
        const data = await res.json()
        if (data.success) {
            setBilling({ waiverApplied: true, waiverCode })
            toast.success("Waiver applied successfully")
        } else {
            toast.error(data.error || "Invalid waiver code")
        }
    } catch (e) {
        toast.error("Failed to apply waiver")
    } finally {
        setIsApplyingWaiver(false)
    }
  }

  const handleAddPayment = async () => {
      setIsAddingCard(true)
      try {
          const res = await fetch('/api/onboarding/billing/stripe/add-payment-method', { method: 'POST' })
          const data = await res.json()
          if (data.success) {
              setBilling({ paymentMethodAdded: true })
              toast.success("Payment method added")
          }
      } catch (e) {
          toast.error("Failed to add payment method")
      } finally {
          setIsAddingCard(false)
      }
  }

  const canContinue = billing.waiverApplied || billing.paymentMethodAdded

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-muted-foreground">Usage-based subscription. Pay for compute + agent usage.</p>
      </div>

      <div className="space-y-6">
          {/* Waiver Section */}
          <div className="space-y-3">
              <div className="flex gap-2">
                  <Input 
                      placeholder="Enter waiver code" 
                      value={waiverCode}
                      onChange={(e) => setWaiverCode(e.target.value)}
                      disabled={billing.waiverApplied}
                  />
                  <Button 
                      onClick={handleApplyWaiver} 
                      disabled={billing.waiverApplied || !waiverCode || isApplyingWaiver}
                      variant="secondary"
                  >
                      {isApplyingWaiver ? <Loader2 className="w-4 h-4 animate-spin" /> : "Apply"}
                  </Button>
              </div>
              {billing.waiverApplied && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-md">
                      <Tag className="w-4 h-4" />
                      Waiver applied — subscription fees waived.
                  </div>
              )}
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-muted"></div>
            <span className="flex-shrink-0 mx-4 text-muted-foreground text-xs uppercase">or</span>
            <div className="flex-grow border-t border-muted"></div>
          </div>

          {/* Stripe Section */}
          <div>
              {billing.paymentMethodAdded ? (
                  <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 p-3 rounded-md">
                      <CreditCard className="w-4 h-4" />
                      Payment method added
                  </div>
              ) : (
                  <Button 
                      className="w-full h-12 text-base" 
                      onClick={handleAddPayment}
                      disabled={billing.waiverApplied || isAddingCard}
                  >
                      {isAddingCard ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <CreditCard className="w-4 h-4 mr-2" />}
                      Add payment method
                  </Button>
              )}
          </div>
      </div>

      <div className="pt-8">
        <Button 
          className="w-full" 
          disabled={!canContinue}
          onClick={() => router.push('/onboarding/first-session')}
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
