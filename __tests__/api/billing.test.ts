import { POST as applyWaiver } from '@/app/api/onboarding/billing/waiver/apply/route'
import { POST as addPaymentMethod } from '@/app/api/onboarding/billing/stripe/add-payment-method/route'

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({ data, options })),
  },
}))

describe('/api/onboarding/billing/waiver/apply', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should apply valid waiver code WALKANDCODE2026', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ code: 'WALKANDCODE2026' }),
    } as any

    const response = await applyWaiver(mockRequest)

    expect(response.data).toEqual({ success: true })
  })

  it('should apply valid waiver code BETA', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ code: 'BETA' }),
    } as any

    const response = await applyWaiver(mockRequest)

    expect(response.data).toEqual({ success: true })
  })

  it('should reject invalid waiver code', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ code: 'INVALID_CODE' }),
    } as any

    const response = await applyWaiver(mockRequest)

    expect(response.data).toEqual({
      success: false,
      error: 'Invalid waiver code'
    })
  })

  it('should return error when code is missing', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({}),
    } as any

    const response = await applyWaiver(mockRequest)

    expect(response.data).toEqual({
      success: false,
      error: 'Code is required'
    })
  })
})

describe('/api/onboarding/billing/stripe/add-payment-method', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should successfully add payment method', async () => {
    const response = await addPaymentMethod()

    expect(response.data).toEqual({ success: true })
  })
})