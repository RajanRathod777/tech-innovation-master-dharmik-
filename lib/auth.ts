import { NextRequest } from "next/server"

export interface AdminUser {
  username: string
  password: string
}

// Simple admin credentials (in production, use proper authentication)
const ADMIN_CREDENTIALS = {
  username: process.env.ADMIN_USERNAME ,
  password: process.env.ADMIN_PASSWORD 
}

export function validateAdmin(username: string, password: string): boolean {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password
}

export function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get("admin-token")?.value
  return token === "authenticated"
}
