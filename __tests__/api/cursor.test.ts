import { POST as cursorTest } from '@/app/api/onboarding/cursor/test/route'

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({ data, options })),
  },
}))

describe('/api/onboarding/cursor/test', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return success for valid Cursor API key', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ apiKey: 'cur_valid123456789' }),
    } as any

    const response = await cursorTest(mockRequest)

    expect(response.data).toEqual({ success: true })
  })

  it('should return error when apiKey is missing', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({}),
    } as any

    const response = await cursorTest(mockRequest)

    expect(response.data).toEqual({
      success: false,
      error: 'API key is required'
    })
  })

  it('should handle network errors gracefully', async () => {
    const mockRequest = {
      json: jest.fn().mockRejectedValue(new Error('Network error')),
    } as any

    try {
      await cursorTest(mockRequest)
    } catch (error) {
      expect(error).toEqual(new Error('Network error'))
    }
  })
})