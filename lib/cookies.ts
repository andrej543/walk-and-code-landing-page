const COOKIE_DOMAIN = ".walkandcode.com";
const COOKIE_OPTIONS = "Path=/; Secure; SameSite=Lax";

const ACCESS_TOKEN_MAX_AGE = 86400; // 24 hours
const ID_TOKEN_MAX_AGE = 86400; // 24 hours
const REFRESH_TOKEN_MAX_AGE = 31104000; // 360 days

export function setAuthCookies(tokens: {
  access_token: string;
  id_token: string;
  refresh_token?: string;
}) {
  const { access_token, id_token, refresh_token } = tokens;

  document.cookie = `wc_access_token=${access_token}; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=${ACCESS_TOKEN_MAX_AGE}`;
  document.cookie = `wc_id_token=${id_token}; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=${ID_TOKEN_MAX_AGE}`;

  if (refresh_token) {
    document.cookie = `wc_refresh_token=${refresh_token}; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=${REFRESH_TOKEN_MAX_AGE}`;
  }
}

export function clearAuthCookies() {
  document.cookie = `wc_access_token=; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=0`;
  document.cookie = `wc_id_token=; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=0`;
  document.cookie = `wc_refresh_token=; Domain=${COOKIE_DOMAIN}; ${COOKIE_OPTIONS}; Max-Age=0`;
}

export function getCookie(name: string): string | null {
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? match[2] : null;
}

export function getAuthCookies() {
  return {
    access_token: getCookie("wc_access_token"),
    id_token: getCookie("wc_id_token"),
    refresh_token: getCookie("wc_refresh_token"),
  };
}

/**
 * Validates that a redirect URL is safe (only allows walkandcode.com and subdomains).
 */
export function isValidRedirectUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.hostname === "walkandcode.com" || parsed.hostname.endsWith(".walkandcode.com");
  } catch {
    return false;
  }
}
