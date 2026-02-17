'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff } from "lucide-react"
import { useOnboardingStore } from '@/store/onboarding-store'

interface SecretField {
  key: 'aws_access_key_id' | 'aws_secret_access_key' | 'aws_default_region'
  label: string
  placeholder: string
  sensitive: boolean
  helpText?: string
}

const fields: SecretField[] = [
  { key: 'aws_access_key_id', label: 'Access Key ID', placeholder: 'AKIA...', sensitive: true },
  { key: 'aws_secret_access_key', label: 'Secret Access Key', placeholder: 'Your AWS secret key', sensitive: true },
  { key: 'aws_default_region', label: 'Default Region', placeholder: 'us-east-2', sensitive: false, helpText: 'e.g. us-east-1, us-west-2, eu-west-1' },
]

export default function EnvPage() {
  const router = useRouter()
  const { secrets, setSecrets } = useOnboardingStore()

  const [values, setValues] = useState<Record<string, string>>({
    aws_access_key_id: secrets.aws_access_key_id,
    aws_secret_access_key: secrets.aws_secret_access_key,
    aws_default_region: secrets.aws_default_region,
  })

  const [visible, setVisible] = useState<Record<string, boolean>>({})

  const toggleVisible = (key: string) => {
    setVisible((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const anyFilled = fields.some((f) => values[f.key]?.trim())
  const allFilled = fields.every((f) => values[f.key]?.trim())
  const isPartial = anyFilled && !allFilled

  const handleContinue = () => {
    setSecrets({
      aws_access_key_id: values.aws_access_key_id.trim(),
      aws_secret_access_key: values.aws_secret_access_key.trim(),
      aws_default_region: values.aws_default_region.trim(),
    })
    router.push('/onboarding/verify')
  }

  const handleSkip = () => {
    setSecrets({
      aws_access_key_id: '',
      aws_secret_access_key: '',
      aws_default_region: '',
    })
    router.push('/onboarding/verify')
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold">AWS credentials</h1>
        <p className="text-muted-foreground">
          These are stored securely and used to power your machine. You can add these later if you prefer.
        </p>
      </div>

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.key} className="space-y-2">
            <Label htmlFor={field.key}>{field.label}</Label>
            <div className="relative">
              <Input
                id={field.key}
                type={field.sensitive && !visible[field.key] ? 'password' : 'text'}
                placeholder={field.placeholder}
                value={values[field.key]}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                className={field.sensitive ? 'pr-10' : ''}
              />
              {field.sensitive && (
                <button
                  type="button"
                  onClick={() => toggleVisible(field.key)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {visible[field.key] ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
            {field.helpText && (
              <p className="text-xs text-muted-foreground">{field.helpText}</p>
            )}
          </div>
        ))}
      </div>

      {isPartial && (
        <p className="text-xs text-yellow-600 dark:text-yellow-400">
          Please fill in all AWS fields, or skip to continue without AWS credentials.
        </p>
      )}

      <div className="pt-4 space-y-2">
        <Button className="w-full" disabled={isPartial} onClick={allFilled ? handleContinue : handleSkip}>
          {allFilled ? 'Continue' : 'Skip'}
        </Button>
        {allFilled && (
          <Button variant="ghost" className="w-full text-muted-foreground" onClick={handleSkip}>
            Skip instead
          </Button>
        )}
      </div>
    </div>
  )
}
