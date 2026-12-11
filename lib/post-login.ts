// lib/post-login.ts
// Post-authentication routing for the crew app.
//
// One rule, independent of which app the user opened:
//   0 accounts  → crew onboarding (/start creates the crew profile)
//   1 account   → that account's home (cross-app when it lives elsewhere)
//   2+ accounts → /select-role, with one card per account

export interface CrewRole {
  type: 'staff' | 'crew' | 'customer' | 'tabeza' | 'crew_agency' | 'brand_owner'
  label: string
  description: string
  url: string
  barName?: string
  picker?: boolean
}

export function resolveCrewPostAuthRoute(roles: CrewRole[]): string {
  if (!Array.isArray(roles) || roles.length === 0) return '/start'
  if (roles.length > 1) return '/select-role'

  const only = roles[0]
  if (only.type === 'crew') return '/start'
  return only.url || '/start'
}

/**
 * Follow a post-login destination. A role URL pointing at another Tabeza app
 * is a different origin, so it needs a full navigation rather than the Next
 * router (which would try to resolve it inside this app).
 */
export function goAfterLogin(
  dest: string,
  router: { push: (href: string) => void; replace: (href: string) => void },
  mode: 'push' | 'replace' = 'push',
): void {
  if (/^https?:\/\//i.test(dest)) {
    try {
      if (new URL(dest).origin !== window.location.origin) {
        window.location.replace(dest)
        return
      }
    } catch {
      // Malformed URL — fall through to the router.
    }
  }
  if (mode === 'replace') router.replace(dest)
  else router.push(dest)
}
