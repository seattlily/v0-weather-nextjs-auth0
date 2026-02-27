import { type NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  const domain = process.env.AUTH0_DOMAIN
  const clientId = process.env.AUTH0_CLIENT_ID
  const appBaseUrl = process.env.APP_BASE_URL
  const secret = process.env.AUTH0_SECRET

  if (!domain || !clientId || !appBaseUrl || !secret) {
    return NextResponse.next()
  }

  try {
    const { auth0 } = await import("./lib/auth0")
    if (!auth0) return NextResponse.next()
    return await auth0.middleware(request)
  } catch {
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
}
