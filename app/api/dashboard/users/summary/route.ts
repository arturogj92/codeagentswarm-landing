import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, COOKIE_NAME } from '@/lib/auth'
import { supabaseRpc } from '@/lib/supabase-client'
import type { UserActivitySummary } from '@/app/(dashboard)/dashboard/users/users-activity'

export async function GET(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value
  if (!token || !(await verifyToken(token))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const summary = await supabaseRpc<UserActivitySummary>({
      fn: 'user_activity_summary_v2',
      signal: AbortSignal.timeout(5_000),
    })
    return NextResponse.json(summary, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch {
    return NextResponse.json({ error: 'Summary unavailable' }, { status: 503 })
  }
}
