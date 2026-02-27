import { NextResponse } from "next/server"

export async function GET() {
  const vars = [
    "AUTH0_DOMAIN",
    "AUTH0_ISSUER_BASE_URL",
    "AUTH0_BASE_URL",
    "APP_BASE_URL",
    "AUTH0_CLIENT_ID",
    "AUTH0_CLIENT_SECRET",
    "AUTH0_SECRET",
  ]

  const status: Record<string, string> = {}
  for (const v of vars) {
    const val = process.env[v]
    if (!val) {
      status[v] = "MISSING"
    } else {
      // Show first 10 chars only for security
      status[v] = `${val.substring(0, 10)}...`
    }
  }

  return NextResponse.json(status)
}
