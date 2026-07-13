import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function updateSession(request: NextRequest) {
  // TODO: refresh Supabase sessions here once authentication is enabled.
  return NextResponse.next({ request });
}
