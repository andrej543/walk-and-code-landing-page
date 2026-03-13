const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://t6mck18z5h.execute-api.us-east-2.amazonaws.com/prod'

// ── Types ──────────────────────────────────────────────────────────────

export interface SignupRequest {
  name: string
  email: string
  password: string
  subdomain: string
  phone_number?: string
  country_code?: string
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
  password?: string
}

export interface ConfirmResponse {
  message: string
  user_sub: string
  subdomain: string
  access_token?: string
  id_token?: string
  refresh_token?: string
  expires_in?: number
  token_type?: string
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
  instance_id: string | null
  state: 'not_provisioned' | 'pending' | 'running' | 'stopping' | 'stopped'
  public_ip: string | null
  subdomain: string | null
  launch_time: string | null
  frontend_url: string | null
  backend_url: string | null
  health: 'not_provisioned' | 'starting' | 'healthy' | 'degraded' | 'stopped' | 'unknown'
  billing?: {
    billing_status: BillingStatus
  }
  access_allowed?: boolean
}

export type BillingStatus =
  | 'no_subscription'
  | 'checkout_pending'
  | 'active'
  | 'grace_period'
  | 'canceled'
  | 'blocked'

export interface BillingSnapshot {
  user_sub: string
  billing_status: BillingStatus
  stripe_subscription_status: string | null
  stripe_customer_id: string | null
  subscription_id: string | null
  price_id: string | null
  cancel_at_period_end: boolean
  current_period_end: number | null
  grace_period_end: number | null
  blocked_at: number | null
  block_reason: string | null
  checkout_session_id: string | null
  checkout_session_expires_at: number | null
  provisioning_requested_at: number | null
  provisioned_at: number | null
  last_event_id: string | null
  last_event_type: string | null
  last_event_created: number | null
  updated_at: number | null
  access_allowed: boolean
  checkout_required: boolean
  portal_available: boolean
}

export interface CheckoutRequest {
  success_url: string
  cancel_url: string
}

export interface CheckoutResponse {
  checkout_url: string
  checkout_session_id: string
  customer_id: string
  expires_at: number
}

export interface PortalRequest {
  return_url: string
}

export interface PortalResponse {
  portal_url: string
}

export interface ApiError {
  error: string
}

// ── Helpers ────────────────────────────────────────────────────────────

function fallbackErrorMessage(path: string, status: number): string {
  if (status >= 500) {
    if (path.startsWith('/billing')) {
      return 'Billing is temporarily unavailable. Please try again in a few minutes.'
    }

    return 'The service is temporarily unavailable. Please try again later.'
  }

  return `Request failed with status ${status}`
}

function sanitizeApiErrorMessage(path: string, status: number, error: unknown): string {
  const message = typeof error === 'string' ? error.trim() : ''

  if (!message) {
    return fallbackErrorMessage(path, status)
  }

  if (status >= 500) {
    if (/no module named ['"][^'"]+['"]|module not found/i.test(message)) {
      return fallbackErrorMessage(path, status)
    }

    if (/traceback|internal server error|exception/i.test(message)) {
      return fallbackErrorMessage(path, status)
    }
  }

  return message
}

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

  const rawBody = await res.text()
  const data = rawBody ? safeParseJson(rawBody) : null

  if (!res.ok) {
    const apiMessage =
      typeof data === 'object' && data !== null && 'error' in data ? (data as ApiError).error : data

    throw new ApiRequestError(
      sanitizeApiErrorMessage(path, res.status, apiMessage),
      res.status
    )
  }

  return data as T
}

function safeParseJson(value: string): unknown {
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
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

export async function getBillingStatus(idToken: string): Promise<BillingSnapshot> {
  return request<BillingSnapshot>('/billing/me', {
    headers: authHeaders(idToken),
  })
}

export async function createBillingCheckout(
  idToken: string,
  body: CheckoutRequest
): Promise<CheckoutResponse> {
  return request<CheckoutResponse>('/billing/checkout', {
    method: 'POST',
    headers: authHeaders(idToken),
    body: JSON.stringify(body),
  })
}

export async function createBillingPortal(
  idToken: string,
  body: PortalRequest
): Promise<PortalResponse> {
  return request<PortalResponse>('/billing/portal', {
    method: 'POST',
    headers: authHeaders(idToken),
    body: JSON.stringify(body),
  })
}
