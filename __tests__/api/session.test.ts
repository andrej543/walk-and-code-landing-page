import { POST as startSession } from '@/app/api/onboarding/session/start/route'

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({ data, options })),
  },
}))

describe('/api/onboarding/session/start', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should start session successfully', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({
        repoId: 'repo-123',
        prompt: 'Create a simple hello world app'
      }),
    } as any

    const response = await startSession(mockRequest)

    expect(response.data.success).toBe(true)
    expect(response.data.sessionId).toBeDefined()
    expect(typeof response.data.sessionId).toBe('string')
  })

  it('should generate unique session IDs', async () => {
    const mockRequest1 = {
      json: jest.fn().mockResolvedValue({
        repoId: 'repo-1',
        prompt: 'Test prompt 1'
      }),
    } as any

    const mockRequest2 = {
      json: jest.fn().mockResolvedValue({
        repoId: 'repo-2',
        prompt: 'Test prompt 2'
      }),
    } as any

    const response1 = await startSession(mockRequest1)
    const response2 = await startSession(mockRequest2)

    expect(response1.data.sessionId).not.toBe(response2.data.sessionId)
  })

  it('should handle different prompt content', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({
        repoId: 'repo-123',
        prompt: 'Add user authentication with JWT tokens and implement proper error handling'
      }),
    } as any

    const response = await startSession(mockRequest)

    expect(response.data.success).toBe(true)
    expect(response.data.sessionId).toBeDefined()
  })
})