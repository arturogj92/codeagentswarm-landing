// Mirror DailyBudgetService._todayAllowance in the desktop app (2.6.0).
// The three values describe the first reading of the day. This is the share
// before enforcement, the one-point minimum and any manual extensions.
export function dailyShare(remaining: number, days: number, reserve: number) {
  const available = Math.max(0, remaining - reserve)
  const share = days > 0 ? Math.min(available, available / days) : available
  return Math.round(share * 10) / 10
}
