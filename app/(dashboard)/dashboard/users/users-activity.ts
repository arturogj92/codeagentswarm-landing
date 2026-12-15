export interface UserActivityRow {
  user_id: string
  name: string | null
  email: string
  avatar_url: string | null
  provider: string | null
  subscription_tier: string | null
  subscription_status: string | null
  created_at: string | null
  last_login: string | null
  total_events: number
  active_days: number
  first_active: string | null
  last_active: string | null
  days_since_last: number | null
  current_streak: number
  longest_streak: number
  most_used_agent: string | null
  most_launched_agent: string | null
  agent_launches: number
  avg_terminal_slots: number | null
  max_terminal_slots: number | null
  terminal_metric_source: 'launches' | 'tab_slots' | null
  last7: boolean[]
  work_periods_7d: number
  work_periods_30d: number
  last_app_version: string | null
  activation_at: string | null
  integration_providers: string[]
  outreach_status: 'eligible' | 'contacted' | 'replied' | 'excluded'
}

export interface UserActivityOverview {
  users: UserActivityRow[]
  generated_at: string
}

export function parseUserActivityOverview(payload: unknown): UserActivityOverview {
  if (!payload || typeof payload !== 'object' || !('users' in payload) || !Array.isArray(payload.users)) {
    throw new Error('Invalid user activity response')
  }
  const generated = 'generated_at' in payload ? payload.generated_at : null
  return {
    users: payload.users,
    generated_at: typeof generated === 'string' && generated ? generated : new Date().toISOString(),
  }
}

export interface UserActivityCharts {
  generated_at: string
  window_days: number
  users_by_platform: { platform: string; users: number }[]
  downloads_7d: { platform: string; downloads: number }[]
  agent_daily: { day: string; agent: string; sessions: number; users: number }[]
}

export function buildAgentTrend(charts: UserActivityCharts) {
  const today = new Date(charts.generated_at)
  today.setUTCHours(0, 0, 0, 0)
  const days = Array.from({ length: charts.window_days }, (_, index) => (
    new Date(today.getTime() - (charts.window_days - 1 - index) * 86_400_000).toISOString().slice(0, 10)
  ))
  const rows = new Map(charts.agent_daily.map((row) => [`${row.day}:${row.agent}`, row]))
  const agents = [...new Set(charts.agent_daily.map((row) => row.agent))].sort()
  return {
    days,
    series: agents.map((agent) => ({
      agent,
      points: days.map((day) => ({
        sessions: rows.get(`${day}:${agent}`)?.sessions ?? 0,
        users: rows.get(`${day}:${agent}`)?.users ?? 0,
      })),
    })),
  }
}

export type RealtimeWindowHours = 0.5 | 1 | 4 | 12 | 24

export interface RealtimeActivitySnapshot {
  generated_at: string
  window_minutes: number
  // Signed-in apps seen by the plan check or a click; absent before migration 059.
  connected_users?: number
  connected_now?: number
  active_users: number
  active_now: number
  events: number
  agent_sessions: number
  buckets: { bucket_start: string; events: number }[]
  latest_users: {
    user_id: string
    name: string | null
    email: string
    avatar_url: string | null
    action: string
    occurred_at: string
    app_version: string | null
    agent: string | null
    workspace_view: 'grid' | 'tabs' | 'list' | null
  }[]
  top_actions: { action: string; events: number }[]
  action_breakdown?: {
    action: string
    actions: { label: string; events: number }[]
  }[]
  agents: { agent: string; users: number; sessions: number }[]
}

export function realtimeActionBreakdown(snapshot: RealtimeActivitySnapshot, action: string) {
  return snapshot.action_breakdown?.find((group) => group.action === action)?.actions || []
}

export function parseRealtimeWindowHours(value: unknown): RealtimeWindowHours | null {
  const hours = Number(value ?? 1)
  return hours === 0.5 || hours === 1 || hours === 4 || hours === 12 || hours === 24 ? hours : null
}

export interface UserGlobalAction {
  action: string
  events: number
  users: number
}

export const MAIN_BUTTONS = [
  { action: 'nav_kanban', label: 'Open Kanban' },
  { action: 'nav_create_task', label: 'Create task' },
  { action: 'nav_history', label: 'Conversation history' },
  { action: 'nav_quick_switcher', label: 'Search open agents' },
  { action: 'nav_git_status', label: 'Git' },
  { action: 'navbar_shortcut_open', label: 'Open shortcut' },
  { action: 'button_app_add_terminal_btn', label: 'New agent' },
  { action: 'navbar_add_shortcut', label: 'Add shortcut' },
  { action: 'button_app_new_tab_btn', label: 'New agent (sidebar)' },
  { action: 'settings_open', label: 'Settings' },
]

export function mainButtonUsage(actions: UserGlobalAction[]) {
  return MAIN_BUTTONS.map((button) => {
    const usage = actions.find(({ action }) => action === button.action)
    return { ...button, events: usage?.events ?? null, users: usage?.users ?? null }
  })
}

export interface UserFeatureAdoption {
  feature: string
  category: 'workspace' | 'automation'
  coverage: 'exact' | 'historical_proxy' | 'starts_this_release'
  has_data: boolean
  users: number
  reach_pct: number | null
  repeat_users: number
  repeat_pct: number | null
  eligible_users: number
  returned_users: number
  return_30d_pct: number | null
  baseline_return_30d_pct: number | null
  return_lift_pp: number | null
}

export interface UserCohortHealth {
  mau: number
  previous_mau: number
  mau_change: number
  mau_change_pct: number | null
  second_terminal_eligible: number
  second_terminal_users: number
  second_terminal_pct: number | null
  previous_second_terminal_pct: number | null
  second_terminal_delta_pp: number | null
  repeat_users: number
  repeat_pct: number | null
  previous_repeat_pct: number | null
  repeat_delta_pp: number | null
  median_active_days: number | null
  previous_median_active_days: number | null
  median_active_days_delta: number | null
  wau: number
  weekly_stickiness_pct: number | null
  previous_weekly_stickiness_pct: number | null
  weekly_stickiness_delta_pp: number | null
  return_eligible: number
  return_users: number
  return_pct: number | null
  previous_return_pct: number | null
  return_delta_pp: number | null
}

export interface UserBehaviorMetric {
  feature: 'search_terminals' | 'command_palette' | 'conversation_history'
  coverage: 'exact' | 'historical_proxy'
  users: number
  reach_pct: number | null
  avg_users_per_day: number
  median_uses: number | null
  repeat_users: number
  repeat_pct: number | null
  outcome_users: number
  outcome_events: number
  shortcut_users: number | null
  outcome_coverage: 'exact' | 'starts_this_release'
}

export interface WorkspaceModeMetric {
  mode: 'grid' | 'tabs' | 'list'
  events: number
  share_pct: number | null
}

export function workspaceModeCopy(
  coverage: UserGlobalMetrics['workspace_mode_coverage'],
  events: number,
  users: number,
) {
  const userLabel = `${users} ${users === 1 ? 'user' : 'users'}`

  if (coverage === 'selection_only') {
    return {
      title: 'Manual mode changes',
      description: 'Early preference signal across Grid, Tabs and List.',
      leaderLabel: 'Most selected',
      sample: `${events} manual changes from ${userLabel}. Default modes are missing, so this is not usage share yet.`,
    }
  }

  return {
    title: 'Workspace mode use',
    description: 'Share of tracked terminal launches across Grid, Tabs and List.',
    leaderLabel: 'Most used',
    sample: coverage === 'exact'
      ? `${events} tracked launches from ${userLabel}. Default modes count.`
      : 'Collecting tracked launches, including default modes, from this release.',
  }
}

export type GlobalWindowDays = 1 | 7 | 30 | 180
export type FeatureWindowDays = 7 | 30 | 90 | 180

export interface MobileRelayAccessRequest {
  id: string
  email: string
  platform: 'web' | 'ios' | 'android'
  discord_user_id: string
  discord_username: string
  user_id: string | null
  account_name: string | null
  requested_at: string
  invited_at: string | null
  invited_by: string | null
}

export interface MobileRelayAdoption {
  window_days: number
  requested_accounts: number
  invited_accounts: number
  paired_accounts: number
  connected_accounts: number
  active_accounts: number
  requests: MobileRelayAccessRequest[]
}

export interface UserGlobalMetrics {
  generated_at: string
  window_days: number
  feature_window_days: number
  registered_users: number
  active_users: number
  excluded_users: number
  events: number
  top_actions: UserGlobalAction[]
  actions: UserGlobalAction[]
  features: UserFeatureAdoption[]
  mobile_relay: MobileRelayAdoption
  behavior_window_days: number
  health: UserCohortHealth
  behaviors: UserBehaviorMetric[]
  workspace_mode_coverage: 'exact' | 'selection_only' | 'starts_this_release'
  workspace_mode_events: number
  workspace_mode_users: number
  workspace_modes: WorkspaceModeMetric[]
  avg_terminal_slots: number | null
  max_terminal_slots: number | null
  terminal_metric_source: 'launches' | 'tab_slots' | 'mixed' | null
  top_user_share: number
  top_two_share: number
}

export interface UserActivityDetail {
  calendar: { d: string; events: number }[]
  agents: { agent: string; n: number }[]
  top_actions: { action: string; n: number }[]
  recent_activity: { action: string; occurred_at: string; app_version: string | null }[]
  account: {
    username: string | null
    provider: string | null
    created_at: string | null
    updated_at: string | null
    last_login: string | null
    session_count: number
    last_session_at: string | null
  }
  integrations: {
    provider: string
    provider_url: string | null
    account_name: string | null
    account_email: string | null
    created_at: string | null
    last_synced_at: string | null
    credential_state: 'valid' | 'expired' | 'unknown'
  }[]
  outreach: {
    is_excluded: boolean
    exclusion_reason: string | null
    events: {
      template_slug: string
      sent_at: string
      responded_at: string | null
      is_dry_run: boolean
    }[]
  }
  billing: {
    tier: string | null
    status: string | null
    cancel_at_period_end: boolean
    cancel_at: string | null
    end_date: string | null
    last_payment_at: string | null
    updated_at: string | null
  }
  cloud_tasks: {
    total: number
    owned: number
    assigned: number
    synced: number
    conflicts: number
    recently_completed: number
    by_status: Record<string, number>
  }
  behavior: {
    window_days: number
    active_days: number
    search_opens: number
    search_switches: number
    palette_opens: number
    palette_runs: number
    history_opens: number
    history_restores: number
    workspace_mode: 'grid' | 'tabs' | 'list' | null
    workspace_mode_launches: number | null
    workspace_mode_pct: number | null
  }
}

export type Lifecycle = 'active' | 'inactive' | 'dormant' | 'no-tracked'
export type LifecycleFilter = 'all' | Lifecycle

export interface UserFilters {
  query: string
  lifecycle: LifecycleFilter
  agent: string
  activation: 'all' | 'activated' | 'not-activated'
  version: string
  provider: string
  plan: string
  integration: string
  outreach: 'all' | UserActivityRow['outreach_status']
}

export const EMPTY_USER_FILTERS: UserFilters = {
  query: '',
  lifecycle: 'all',
  agent: 'all',
  activation: 'all',
  version: 'all',
  provider: 'all',
  plan: 'all',
  integration: 'all',
  outreach: 'all',
}

const AGENT_ALIASES: Record<string, string> = {
  claude: 'claude',
  'claude code': 'claude',
  'claude cli': 'claude',
  codex: 'codex',
  'codex cli': 'codex',
  'openai codex': 'codex',
  antigravity: 'antigravity',
  'antigravity cli': 'antigravity',
  opencode: 'opencode',
  'open code': 'opencode',
  'open code cli': 'opencode',
  'opencode cli': 'opencode',
  kimi: 'kimi',
  'kimi cli': 'kimi',
  grok: 'grok',
  'grok cli': 'grok',
  cursor: 'cursor',
  'cursor agent': 'cursor',
  gemini: 'gemini',
  'gemini cli': 'gemini',
  pi: 'pi',
  'pi cli': 'pi',
  'pi coding agent': 'pi',
  devin: 'devin',
  'devin cli': 'devin',
  muse: 'muse',
  'muse cli': 'muse',
  'muse code': 'muse',
  copilot: 'copilot',
  'copilot cli': 'copilot',
  'github copilot cli': 'copilot',
  cline: 'cline',
  'cline cli': 'cline',
}

const AGENT_LABELS: Record<string, string> = {
  claude: 'Claude Code',
  codex: 'Codex',
  antigravity: 'Antigravity',
  opencode: 'opencode',
  kimi: 'Kimi Code',
  grok: 'Grok Build',
  cursor: 'Cursor',
  gemini: 'Gemini (legacy)',
  pi: 'Pi',
  devin: 'Devin',
  muse: 'Muse Code',
  copilot: 'GitHub Copilot CLI',
  cline: 'Cline',
}

export function normalizeAgent(value: string | null): string {
  if (!value) return ''
  const normalized = value.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
  return AGENT_ALIASES[normalized] ?? normalized
}

export function agentLabel(value: string | null): string {
  const normalized = normalizeAgent(value)
  if (!normalized) return 'Unknown'
  return AGENT_LABELS[normalized] ?? normalized.replace(/\b\w/g, (character) => character.toUpperCase())
}

export function primaryAgentSignal(user: UserActivityRow): {
  agent: string
  source: 'launches' | 'selections' | 'none'
} {
  const launched = normalizeAgent(user.most_launched_agent)
  if (launched) return { agent: launched, source: 'launches' }
  const selected = normalizeAgent(user.most_used_agent)
  if (selected) return { agent: selected, source: 'selections' }
  return { agent: '', source: 'none' }
}

export function summarizeCohortHealth(health: UserCohortHealth): { title: string; copy: string } {
  const engagementDeltas = [
    health.second_terminal_delta_pp,
    health.repeat_delta_pp,
    health.weekly_stickiness_delta_pp,
    health.return_delta_pp,
  ].filter((value): value is number => value !== null)
  const improving = engagementDeltas.filter((value) => value > 0).length
  const weakening = engagementDeltas.filter((value) => value < 0).length

  if (health.mau_change > 0 && weakening > improving) {
    return {
      title: 'Audience growth is accelerating; engagement needs attention.',
      copy: 'More people arrived, while most activation and repeat-use signals fell against the previous cohort.',
    }
  }
  if (health.mau_change < 0 && improving > weakening) {
    return {
      title: 'The active audience shrank, while engagement improved.',
      copy: 'Fewer people used the app, but the users who did showed stronger activation or repeat use.',
    }
  }
  if (health.mau_change >= 0 && improving >= weakening) {
    return {
      title: 'Audience and engagement are moving in the same direction.',
      copy: 'Active-user growth is supported by stable or improving activation and repeat-use signals.',
    }
  }
  return {
    title: 'Audience and engagement both softened.',
    copy: 'Use the individual signals to separate acquisition, activation and retention problems.',
  }
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export function parseExcludedUserIds(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 250) return null
  if (!value.every((entry) => typeof entry === 'string' && UUID_PATTERN.test(entry))) return null
  return [...new Set(value)]
}

export function parseGlobalWindowDays(value: unknown): GlobalWindowDays | null {
  if (value === undefined) return 7
  return value === 1 || value === 7 || value === 30 || value === 180 ? value : null
}

export function parseFeatureWindowDays(value: unknown): FeatureWindowDays | null {
  if (value === undefined) return 30
  return value === 7 || value === 30 || value === 90 || value === 180 ? value : null
}

// Usage trend: every signed-in app (plan checks) plus users sharing analytics (clicks).
export type TrendDays = 14 | 30

export interface UsageTrend {
  generated_at: string
  days: number
  coverage_start: string | null
  connected_now: number
  active_today: number
  active_24h: number
  active_7d: number
  daily_average: number | null
  streak_7: number
  daily: { day: string; active: number; signups: number }[]
  weeks: {
    starts_at: string
    ends_at: string
    active: number
    returning: number
    new: number
    back: number
    left: number
    signups: number
  }[]
}

export function parseTrendDays(value: unknown): TrendDays | null {
  if (value === undefined) return 30
  return value === 14 || value === 30 ? value : null
}

/** Daily average over active-in-7-days, as a whole percentage. */
export function stickinessPct(trend: Pick<UsageTrend, 'daily_average' | 'active_7d'>): number | null {
  if (!trend.active_7d || trend.daily_average === null) return null
  return Math.round((Number(trend.daily_average) / trend.active_7d) * 100)
}

/** A chart ceiling that splits into three whole steps (30, 60, 90...). */
export function trendScale(values: number[]): number {
  return Math.max(30, Math.ceil(Math.max(0, ...values) / 30) * 30)
}

// Rolling windows ending now, like the global metrics (`last_seen >= now() - N days`); calendar
// days would shrink "last 7 days" to barely six early in the UTC day.
export function getLifecycle(lastActive: string | null, now = Date.now()): Lifecycle {
  const at = lastActive ? Date.parse(lastActive) : Number.NaN
  if (!Number.isFinite(at)) return 'no-tracked'
  const age = now - at
  if (age <= 7 * 86_400_000) return 'active'
  if (age <= 30 * 86_400_000) return 'inactive'
  return 'dormant'
}

export function compareAppVersions(left: string | null, right: string | null, direction: 1 | -1): number {
  if (!left) return right ? 1 : 0
  if (!right) return -1
  return left.localeCompare(right, undefined, { numeric: true, sensitivity: 'base' }) * direction
}

export type UserActivitySummary = ReturnType<typeof summarizeUsers>

export function parseUserActivitySummary(data: unknown): UserActivitySummary | null {
  if (!data || typeof data !== 'object') return null
  const counts = data as UserActivitySummary
  if (!Object.keys(summarizeUsers([])).every(key => {
    const value = counts[key as keyof UserActivitySummary]
    return Number.isSafeInteger(value) && value >= 0
  })) return null
  return counts
}

export function summarizeUsers(users: UserActivityRow[], now = new Date()) {
  const cutoff = now.getTime() - 30 * 86_400_000
  let new30 = 0
  let active7 = 0
  let active30 = 0
  let activated = 0
  let inactive = 0
  let dormant = 0
  let noTracked = 0

  for (const user of users) {
    const createdAt = Date.parse(user.created_at || '')
    if (Number.isFinite(createdAt) && createdAt >= cutoff && createdAt <= now.getTime()) new30 += 1
    if (user.activation_at) activated += 1

    switch (getLifecycle(user.last_active, now.getTime())) {
      case 'active':
        active7 += 1
        active30 += 1
        break
      case 'inactive':
        inactive += 1
        active30 += 1
        break
      case 'dormant':
        dormant += 1
        break
      case 'no-tracked':
        noTracked += 1
        break
    }
  }

  return {
    total: users.length,
    new30,
    active7,
    active30,
    activated,
    inactive,
    dormant,
    noTracked,
  }
}

export function filterUsers(users: UserActivityRow[], filters: UserFilters, now = Date.now()): UserActivityRow[] {
  const query = filters.query.trim().toLowerCase()

  return users.filter((user) => {
    if (
      query &&
      ![user.name, user.email, user.user_id]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    ) return false

    if (filters.lifecycle !== 'all' && getLifecycle(user.last_active, now) !== filters.lifecycle) return false
    if (filters.agent !== 'all' && primaryAgentSignal(user).agent !== filters.agent) return false
    if (filters.activation === 'activated' && !user.activation_at) return false
    if (filters.activation === 'not-activated' && user.activation_at) return false
    if (filters.version === 'unknown' && user.last_app_version !== null) return false
    if (filters.version !== 'all' && filters.version !== 'unknown' && user.last_app_version !== filters.version) return false
    if (filters.provider !== 'all' && user.provider !== filters.provider) return false
    if (filters.plan !== 'all' && user.subscription_tier !== filters.plan) return false
    if (filters.integration === 'none' && user.integration_providers.length > 0) return false
    if (
      filters.integration !== 'all' &&
      filters.integration !== 'none' &&
      !user.integration_providers.includes(filters.integration)
    ) return false
    if (filters.outreach !== 'all' && user.outreach_status !== filters.outreach) return false

    return true
  })
}
