import { type NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  // Only run Auth0 middleware when all env vars are configured
  const isAuth0Ready =
    !!process.env.AUTH0_DOMAIN &&
    !!process.env.AUTH0_CLIENT_ID &&
    !!process.env.APP_BASE_URL &&
    !!process.env.AUTH0_SECRET

  if (!isAuth0Ready) {
    return NextResponse.next()
  }

  const { auth0 } = await import("./lib/auth0")
  if (!auth0) return NextResponse.next()
  return await auth0.middleware(request)
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
}
