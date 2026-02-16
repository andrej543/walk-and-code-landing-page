const BASE_URL = 'https://t6mck18z5h.execute-api.us-east-2.amazonaws.com/prod'

// ── Types ──────────────────────────────────────────────────────────────

export interface SignupRequest {
  name: string
  email: string
  password: string
  subdomain: string
  phone_number?: string
  secrets?: Record<string, string>
}

export interface SignupResponse {
  message: string
  user_sub: string
  email: string
  subdomain: string
  provisioning_started: boolean
}

export interface ConfirmRequest {
  email: string
  code: string
}

export interface ConfirmResponse {
  message: string
  user_sub: string
  subdomain: string
}

export interface SigninRequest {
  email: string
  password: string
}

export interface SigninResponse {
  access_token: string
  id_token: string
  refresh_token: string
  expires_in: number
  token_type: string
}

export interface RefreshRequest {
  refresh_token: string
}

export interface RefreshResponse {
  access_token: string
  id_token: string
  expires_in: number
  token_type: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  email: string
  code: string
  new_password: string
}

export interface UserProfile {
  sub: string
  email: string
  name: string
  phone_number?: string
  machine_url: string
  instance_id: string
  subdomain: string
  email_verified: string
  created_at: string
  modified_at: string
}

export interface InstanceStatus {
  user_sub: string
  instance_id: string
  state: 'pending' | 'running' | 'stopping' | 'stopped'
  public_ip: string
  subdomain: string
  launch_time: string
  frontend_url: string
  backend_url: string
  health: 'starting' | 'healthy' | 'degraded' | 'stopped' | 'unknown'
}

export interface ApiError {
  error: string
}

// ── Helpers ────────────────────────────────────────────────────────────

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  const data = await res.json()

  if (!res.ok) {
    throw new ApiRequestError(
      (data as ApiError).error || `Request failed with status ${res.status}`,
      res.status
    )
  }

  return data as T
}

export class ApiRequestError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
  }
}

function authHeaders(idToken: string): Record<string, string> {
  return { Authorization: idToken }
}

// ── Auth endpoints (public) ────────────────────────────────────────────

export async function signup(body: SignupRequest): Promise<SignupResponse> {
  return request<SignupResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function confirm(body: ConfirmRequest): Promise<ConfirmResponse> {
  return request<ConfirmResponse>('/auth/confirm', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function signin(body: SigninRequest): Promise<SigninResponse> {
  return request<SigninResponse>('/auth/signin', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function refreshTokens(body: RefreshRequest): Promise<RefreshResponse> {
  return request<RefreshResponse>('/auth/refresh', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function forgotPassword(body: ForgotPasswordRequest): Promise<{ message: string }> {
  return request<{ message: string }>('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export async function resetPassword(body: ResetPasswordRequest): Promise<{ message: string }> {
  return request<{ message: string }>('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

// ── Protected endpoints ────────────────────────────────────────────────

export async function getUserProfile(idToken: string): Promise<UserProfile> {
  return request<UserProfile>('/users/me', {
    headers: authHeaders(idToken),
  })
}

export async function getInstanceStatus(idToken: string): Promise<InstanceStatus> {
  return request<InstanceStatus>('/instance/me', {
    headers: authHeaders(idToken),
  })
}
