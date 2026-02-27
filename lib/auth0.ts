import { Auth0Client } from "@auth0/nextjs-auth0/server"

const isConfigured =
  !!process.env.AUTH0_DOMAIN &&
  !!process.env.AUTH0_CLIENT_ID &&
  !!process.env.APP_BASE_URL &&
  !!process.env.AUTH0_SECRET

export const auth0 = isConfigured
  ? new Auth0Client({
      domain: process.env.AUTH0_DOMAIN!,
      clientId: process.env.AUTH0_CLIENT_ID!,
      clientSecret: process.env.AUTH0_CLIENT_SECRET!,
      appBaseUrl: process.env.APP_BASE_URL!,
      secret: process.env.AUTH0_SECRET!,
    })
  : null

