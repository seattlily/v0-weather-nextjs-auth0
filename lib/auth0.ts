let auth0Instance: import("@auth0/nextjs-auth0/server").Auth0Client | null =
  null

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
    const { Auth0Client } = require("@auth0/nextjs-auth0/server")
    auth0Instance = new Auth0Client({
      domain,
      clientId,
      clientSecret,
      appBaseUrl,
      secret,
    })
  }
} catch {
  // Auth0 not configured — app works without auth
}

export const auth0 = auth0Instance

