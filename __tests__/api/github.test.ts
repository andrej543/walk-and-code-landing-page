import { POST as githubTest } from '@/app/api/onboarding/github/test/route'
import { GET as githubRepos } from '@/app/api/onboarding/github/repos/route'
import { POST as githubCreateRepo } from '@/app/api/onboarding/github/repos/create/route'

// Mock NextResponse
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({ data, options })),
  },
}))

describe('/api/onboarding/github/test', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return success for valid GitHub token', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ apiKey: 'ghp_1234567890abcdef' }),
    } as any

    const response = await githubTest(mockRequest)

    expect(response.data).toEqual({ success: true })
  })

  it('should return error for invalid API key', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({ apiKey: 'invalid' }),
    } as any

    const response = await githubTest(mockRequest)

    expect(response.data).toEqual({
      success: false,
      error: 'Invalid API key format'
    })
  })

  it('should return error when apiKey is missing', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({}),
    } as any

    const response = await githubTest(mockRequest)

    expect(response.data).toEqual({
      success: false,
      error: 'API key is required'
    })
  })
})

describe('/api/onboarding/github/repos', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should return mock repositories', async () => {
    const response = await githubRepos()

    expect(response.data.success).toBe(true)
    expect(Array.isArray(response.data.repos)).toBe(true)
    expect(response.data.repos.length).toBeGreaterThan(0)

    // Check structure of first repo
    const firstRepo = response.data.repos[0]
    expect(firstRepo).toHaveProperty('id')
    expect(firstRepo).toHaveProperty('name')
    expect(firstRepo).toHaveProperty('owner')
    expect(firstRepo).toHaveProperty('private')
  })
})

describe('/api/onboarding/github/repos/create', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should create a new repository with correct naming pattern', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({}),
    } as any

    const response = await githubCreateRepo(mockRequest)

    expect(response.data.success).toBe(true)
    expect(response.data.repo).toBeDefined()

    const repo = response.data.repo
    expect(repo.name).toMatch(/^walkandcode-\w+-\w+$/)
    expect(repo.owner).toBe('user')
    expect(repo.private).toBe(true)
    expect(repo.createdByWalkandcode).toBe(true)
  })

  it('should generate unique repository names', async () => {
    const mockRequest = {
      json: jest.fn().mockResolvedValue({}),
    } as any

    const response1 = await githubCreateRepo(mockRequest)
    const response2 = await githubCreateRepo(mockRequest)

    expect(response1.data.repo.name).not.toBe(response2.data.repo.name)
    expect(response1.data.repo.name).toMatch(/^walkandcode-\w+-\w+$/)
    expect(response2.data.repo.name).toMatch(/^walkandcode-\w+-\w+$/)
  })
})