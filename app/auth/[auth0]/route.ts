import { NextResponse } from "next/server"
import { auth0 } from "@/lib/auth0"

const notConfigured = () =>
  NextResponse.json({ error: "Auth0 is not configured" }, { status: 503 })

export const GET = auth0?.handlers?.GET ?? notConfigured
export const POST = auth0?.handlers?.POST ?? notConfigured
