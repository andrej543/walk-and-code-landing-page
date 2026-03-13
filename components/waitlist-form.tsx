"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Loader2 } from "lucide-react"
import { joinWaitlist } from "@/app/actions/waitlist"

export function WaitlistForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    const result = await joinWaitlist(formData)

    setIsSubmitting(false)

    if (result.success) {
      setIsSubmitted(true)
    } else {
      setError(result.error || "Something went wrong. Please try again.")
    }
  }

  if (isSubmitted) {
    return (
      <div className="p-8 rounded-xl border border-border bg-card text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
        </div>
        <h3 className="text-xl font-semibold">You're on the list!</h3>
        <p className="text-sm text-muted-foreground">
          We'll reach out when we're ready for you. Thanks for your interest in Walk & Code.
        </p>
      </div>
    )
  }

  return (
    <div className="p-8 rounded-xl border border-border bg-card">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold mb-2">Join the Waitlist</h3>
        <p className="text-sm text-muted-foreground">Be the first to know when we launch.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Alex Wang"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-input border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="alex@coolcompany.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="bg-input border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-sm">
            Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (415) 000-0000"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-input border-border"
          />
        </div>

        {error && <p className="text-sm text-red-500 text-center">{error}</p>}

        <Button type="submit" className="w-full mt-2" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Joining...
            </>
          ) : (
            "Join Waitlist"
          )}
        </Button>
      </form>
    </div>
  )
}
