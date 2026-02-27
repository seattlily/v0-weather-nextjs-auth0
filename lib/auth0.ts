import { Auth0Client } from "@auth0/nextjs-auth0/server"

// Support both old and new env var naming conventions
const domain =
  process.env.AUTH0_DOMAIN ||
  process.env.AUTH0_ISSUER_BASE_URL?.replace(/^https?:\/\//, "") ||
  ""
const appBaseUrl =
  process.env.APP_BASE_URL || process.env.AUTH0_BASE_URL || ""
const clientId = process.env.AUTH0_CLIENT_ID || ""
const clientSecret = process.env.AUTH0_CLIENT_SECRET || ""
const secret = process.env.AUTH0_SECRET || ""

const isConfigured = !!domain && !!clientId && !!appBaseUrl && !!secret

console.log("[v0] Auth0 config check:", {
  domain: domain ? `${domain.substring(0, 8)}...` : "MISSING",
  appBaseUrl: appBaseUrl ? `${appBaseUrl.substring(0, 12)}...` : "MISSING",
  clientId: clientId ? "SET" : "MISSING",
  secret: secret ? "SET" : "MISSING",
  isConfigured,
})

export const auth0 = isConfigured
  ? new Auth0Client({
      domain,
      clientId,
      clientSecret,
      appBaseUrl,
      secret,
    })
  : null

