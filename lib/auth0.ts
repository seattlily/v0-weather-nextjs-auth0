import { Auth0Client } from "@auth0/nextjs-auth0/server"

console.log("[v0] AUTH0_DOMAIN:", process.env.AUTH0_DOMAIN)
console.log("[v0] APP_BASE_URL:", process.env.APP_BASE_URL)
console.log("[v0] AUTH0_CLIENT_ID:", process.env.AUTH0_CLIENT_ID ? "SET" : "MISSING")
console.log("[v0] AUTH0_SECRET:", process.env.AUTH0_SECRET ? "SET" : "MISSING")
console.log("[v0] AUTH0_CLIENT_SECRET:", process.env.AUTH0_CLIENT_SECRET ? "SET" : "MISSING")

export const auth0 = new Auth0Client()

