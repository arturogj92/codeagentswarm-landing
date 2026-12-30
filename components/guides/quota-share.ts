// Mirror DailyBudgetService._todayAllowance in the desktop app (2.6.0).
// The three values describe the first reading of the day. This is the share
// before enforcement, the one-point minimum and any manual extensions.
export function dailyShare(remaining: number, days: number, reserve: number) {
  const available = Math.max(0, remaining - reserve)
  const share = days > 0 ? Math.min(available, available / days) : available
  return Math.round(share * 10) / 10
}

// Two readings on the same account and weekly window. Work in tenths of
// a percentage point so a run exactly on the displayed budget still fits.
export function compareWeeklyReadings(start: number, current: number, share: number) {
  if (current > start) return null
  const cost = Math.round((start - current) * 10)
  const left = Math.max(0, Math.round(share * 10) - cost)
  return {
    used: cost / 10,
    left: left / 10,
    afterRepeat: cost === 0 ? null : (left - cost) / 10,
  }
}
