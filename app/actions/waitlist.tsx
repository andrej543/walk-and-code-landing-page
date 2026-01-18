"use server"

import { createClient } from "@/lib/supabase/server"
import { Resend } from "resend"

interface WaitlistData {
  name: string
  email: string
  phone: string
}

export async function joinWaitlist(data: WaitlistData) {
  const supabase = await createClient()

  // Insert into Supabase
  const { error: dbError } = await supabase.from("waitlist").insert({
    name: data.name,
    email: data.email,
    phone: data.phone,
  })

  if (dbError) {
    console.log("[v0] Supabase error:", dbError)
    if (dbError.code === "23505") {
      return { success: false, error: "This email is already on the waitlist." }
    }
    return { success: false, error: "Failed to join waitlist. Please try again." }
  }

  try {
    const resendApiKey = process.env.RESEND_API_KEY
    console.log("[v0] RESEND_API_KEY exists:", !!resendApiKey)

    if (resendApiKey) {
      const resend = new Resend(resendApiKey)

      console.log("[v0] Sending email to andrej@spenatlabs.com...")

      const { data: emailData, error: emailError } = await resend.emails.send({
        from: "onboarding@resend.dev",
        to: "andrej@spenatlabs.com",
        subject: "New Walk & Code Waitlist Signup!",
        html: `
          <h2>New Waitlist Signup</h2>
          <p><strong>Name:</strong> ${data.name}</p>
          <p><strong>Email:</strong> ${data.email}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Time:</strong> ${new Date().toISOString()}</p>
        `,
      })

      if (emailError) {
        console.log("[v0] Resend error:", JSON.stringify(emailError))
      } else {
        console.log("[v0] Email sent successfully:", JSON.stringify(emailData))
      }
    } else {
      console.log("[v0] No RESEND_API_KEY found, skipping email")
    }
  } catch (err) {
    console.log("[v0] Email exception:", err)
  }

  return { success: true }
}
