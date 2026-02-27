import type { Auth0Client } from "@auth0/nextjs-auth0/server"

let auth0: Auth0Client | null = null

try {
  const domain =
    process.env.AUTH0_DOMAIN ||
    process.env.AUTH0_ISSUER_BASE_URL?.replace(/^https?:\/\//, "") ||
    ""
  const appBaseUrl =
    process.env.APP_BASE_URL || process.env.AUTH0_BASE_URL || ""
  const clientId = process.env.AUTH0_CLIENT_ID || ""
  const clientSecret = process.env.AUTH0_CLIENT_SECRET || ""
  const secret = process.env.AUTH0_SECRET || ""

  if (domain && clientId && appBaseUrl && secret) {
    // Dynamic require to avoid top-level crash when env vars are missing
    const { Auth0Client: Client } = require("@auth0/nextjs-auth0/server")
    auth0 = new Client({ domain, clientId, clientSecret, appBaseUrl, secret })
  }
} catch {
  // Auth0 not configured — app will work without authentication
}

export { auth0 }

