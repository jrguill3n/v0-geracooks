import { NextRequest, NextResponse } from "next/server"
import { MAINTENANCE_MODE } from "@/lib/maintenance-mode"

export function proxy(_request: NextRequest) {
  if (!MAINTENANCE_MODE) return NextResponse.next()

  return new NextResponse(null, {
    status: 404,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    },
  })
}

export const config = {
  matcher: ["/:path*"],
}
