import enMuse0 from './en/how-to-use-muse-code'
import esMuse0 from './es/como-usar-muse-code'
import enMuse1 from './en/muse-code-on-windows'
import esMuse1 from './es/muse-code-en-windows'
import enMuse2 from './en/muse-code-models-pricing-privacy'
import esMuse2 from './es/muse-code-modelos-precios-privacidad'
import enMuse3 from './en/muse-code-mcp-skills-workflows'
import esMuse3 from './es/muse-code-mcp-skills-workflows'
import enMuseWonder from './en/muse-wonder-for-coding'
import enGpt61Sol from './en/gpt-6-1-sol-for-coding'
import esGpt61Sol from './es/gpt-6-1-sol-para-programar'
import esMuseWonder from './es/muse-wonder-para-programar'
import enSwe2Benchmarks from './en/swe-2-benchmarks'
import esSwe2Benchmarks from './es/swe-2-benchmarks-comparativa'
import enDevin0 from './en/how-to-use-devin-cli'
import esDevin0 from './es/como-usar-devin-cli'
import enDevin1 from './en/devin-cli-on-windows'
import esDevin1 from './es/devin-cli-en-windows'
import enDevin2 from './en/devin-cli-models-usage-limits'
import esDevin2 from './es/devin-cli-modelos-cuotas'
import enDevin3 from './en/devin-cli-mcp-history'
import esDevin3 from './es/devin-cli-mcp-historial'
// Scheduled Conversations (release 2.5.0): pillar + one guide per agent
import enScheduled0 from './en/schedule-ai-coding-agents'
import esScheduled0 from './es/tareas-programadas-agentes-ia'
import enScheduled1 from './en/schedule-claude-code'
import esScheduled1 from './es/tareas-programadas-claude-code'
import enScheduled2 from './en/schedule-codex'
import esScheduled2 from './es/tareas-programadas-codex'
import enScheduled3 from './en/schedule-antigravity-cli'
import esScheduled3 from './es/tareas-programadas-antigravity-cli'
import enScheduled4 from './en/schedule-opencode'
import esScheduled4 from './es/tareas-programadas-opencode'
import enScheduled5 from './en/schedule-kimi-code'
import esScheduled5 from './es/tareas-programadas-kimi-code'
import enScheduled6 from './en/schedule-grok-build'
import esScheduled6 from './es/tareas-programadas-grok-build'
import enScheduled7 from './en/schedule-cursor-agent'
import esScheduled7 from './es/tareas-programadas-cursor-agent'
import enScheduled8 from './en/schedule-pi-coding-agent'
import esScheduled8 from './es/tareas-programadas-pi-coding-agent'
import enScheduled9 from './en/schedule-devin-cli'
import esScheduled9 from './es/tareas-programadas-devin-cli'
import enScheduled10 from './en/schedule-muse-code'
import esScheduled10 from './es/tareas-programadas-muse-code'
import enScheduled11 from './en/schedule-cline'
import esScheduled11 from './es/tareas-programadas-cline'
import enScheduled12 from './en/schedule-github-copilot-cli'
import esScheduled12 from './es/tareas-programadas-github-copilot-cli'
// Guide registry - maps slugs to guide content

import type { Guide } from './types'

// English guides
import enMultipleTerminals from './en/how-to-use-multiple-claude-code-terminals'
import enClaudeCodeHistory from './en/claude-code-history'
import enNotifications from './en/codeagentswarm-notifications'
import enRealTimeChanges from './en/view-claude-code-changes-real-time'
import enHistoryCompleteGuide from './en/claude-code-history-complete-guide'
import enRunMultipleSessions from './en/run-multiple-claude-code-sessions'
import enMultipleAccounts from './en/multiple-claude-code-accounts'
import enTipsAndTricks from './en/claude-code-tips-and-tricks'
import enYoloModeExplained from './en/claude-code-yolo-mode-explained'
import enClaudeCodeVsCursorVsCodex from './en/claude-code-vs-cursor-vs-codex'
import enBestMcpServers from './en/best-mcp-servers-claude-code'
import enClaudeCodeAgentSwarm from './en/claude-code-agent-swarm'
import enCodexAgentSwarm from './en/codex-agent-swarm'
import enAiCliAgentSwarm from './en/ai-cli-agent-swarm'
import enSkillsMarketplace from './en/claude-code-skills-marketplace'
import enTaskManagement from './en/claude-code-task-management'
import enProjectSwitcher from './en/claude-code-project-switcher'
import enAiCommits from './en/ai-commit-messages-claude-code'
import enRunMultipleCodex from './en/run-multiple-codex-sessions'
import enHowToUseAntigravity from './en/how-to-use-antigravity-cli'
import enRunMultipleAntigravity from './en/run-multiple-antigravity-cli-sessions'
import enAntigravityVsGemini from './en/antigravity-cli-vs-gemini-cli'
import enCodexYolo from './en/codex-yolo-mode'
import enAgentTeams from './en/claude-code-agent-teams-vs-codeagentswarm'
import enClaudeGui from './en/claude-code-gui'
import enMultipleChats from './en/run-multiple-claude-chats'
import enClaudeCodeOnWindows from './en/claude-code-on-windows'
import enBestSetupWindows from './en/best-claude-code-setup-windows'
import enCodexVsCursor from './en/codex-cli-vs-cursor'
import enCodexHistory from './en/codex-cli-conversation-history'
import enCodexWindows from './en/codex-cli-on-windows'
import enClaudeCodeLinux from './en/claude-code-on-linux'
import enCodexLinux from './en/codex-cli-on-linux'
import esClaudeCodeLinux from './es/claude-code-en-linux'
import esCodexLinux from './es/codex-cli-en-linux'
import enClaudeCodeMac from './en/claude-code-on-mac'
import enCodexMac from './en/codex-cli-on-mac'
import esClaudeCodeMac from './es/claude-code-en-mac'
import esCodexMac from './es/codex-cli-en-mac'
import enHowToUseCodexCli from './en/how-to-use-codex-cli'
import esComoUsarCodexCli from './es/como-usar-codex-cli'
import enOpencodeOnLinux from './en/opencode-on-linux'
import esOpencodeEnLinux from './es/opencode-en-linux'
import enKimiCodeOnLinux from './en/kimi-code-on-linux'
import esKimiCodeEnLinux from './es/kimi-code-en-linux'
import enAntigravityCliOnLinux from './en/antigravity-cli-on-linux'
import esAntigravityCliEnLinux from './es/antigravity-cli-en-linux'
import enAntigravityCliOnMac from './en/antigravity-cli-on-mac'
import esAntigravityCliEnMac from './es/antigravity-cli-en-mac'
import enGrokBuildOnLinux from './en/grok-build-on-linux'
import esGrokBuildEnLinux from './es/grok-build-en-linux'
import enCursorCliOnLinux from './en/cursor-cli-on-linux'
import esCursorCliEnLinux from './es/cursor-cli-en-linux'
import enPiCodingAgentOnLinux from './en/pi-coding-agent-on-linux'
import esPiCodingAgentEnLinux from './es/pi-coding-agent-en-linux'
import enDevinCliOnLinux from './en/devin-cli-on-linux'
import esDevinCliEnLinux from './es/devin-cli-en-linux'
import enCopilot0 from './en/how-to-use-github-copilot-cli'
import esCopilot0 from './es/como-usar-github-copilot-cli'
import enCopilot1 from './en/github-copilot-cli-models-ai-credits'
import esCopilot1 from './es/github-copilot-cli-modelos-creditos-ia'
import enCopilot2 from './en/github-copilot-cli-on-windows'
import esCopilot2 from './es/github-copilot-cli-en-windows'
import enCopilot3 from './en/github-copilot-cli-on-linux'
import esCopilot3 from './es/github-copilot-cli-en-linux'
import enCopilot4 from './en/github-copilot-cli-mcp-history'
import esCopilot4 from './es/github-copilot-cli-mcp-historial'
import enCopilot5 from './en/github-copilot-cli-agent-swarm'
import esCopilot5 from './es/enjambre-de-agentes-github-copilot-cli'
import enCopilot6 from './en/github-copilot-cli-yolo-mode'
import esCopilot6 from './es/modo-yolo-github-copilot-cli'
import enCopilot7 from './en/github-copilot-cli-vs-claude-code'
import esCopilot7 from './es/github-copilot-cli-vs-claude-code'
// Cline (CodeAgentSwarm 2.5.0, beta)
import enCline0 from './en/how-to-use-cline-cli'
import esCline0 from './es/como-usar-cline-cli'
import enCline1 from './en/cline-vs-claude-code'
import esCline1 from './es/cline-vs-claude-code'
import enCline2 from './en/cline-agent-swarm'
import esCline2 from './es/enjambre-de-agentes-cline'
import enCline3 from './en/cline-cli-on-windows-and-linux'
import esCline3 from './es/cline-cli-en-windows-y-linux'
import enCline4 from './en/cline-conversation-history'
import esCline4 from './es/historial-conversaciones-cline'
import enMuseCodeOnLinux from './en/muse-code-on-linux'
import esMuseCodeEnLinux from './es/muse-code-en-linux'
import enOpenCodeAgentSwarm from './en/opencode-agent-swarm'
import enRunMultipleOpenCode from './en/run-multiple-opencode-sessions'
import enOpenCodeVsCursor from './en/opencode-vs-cursor'
import enOpenCodeWindows from './en/opencode-on-windows'
import enOpenCodeYolo from './en/opencode-yolo-mode'
import enOpenCodeHistory from './en/opencode-conversation-history'
import enShareSkills from './en/share-skills-between-claude-code-codex-antigravity'
import enGitWorktrees from './en/git-worktrees-for-ai-coding-agents'
import enGitWorktreeVsBranch from './en/git-worktree-vs-branch-parallel-ai-agents'
import enClaudeDashboard from './en/claude-code-dashboard'
import enCodexGui from './en/codex-gui'
import enKimiK3WithClaudeCode from './en/kimi-k3-with-claude-code'
import enHowToUseKimiCode from './en/how-to-use-kimi-code'
import enKimiCodeAgentSwarm from './en/kimi-code-agent-swarm'
import enRunMultipleKimiCode from './en/run-multiple-kimi-code-sessions'
import enKimiCodeVsClaudeCode from './en/kimi-code-vs-claude-code'
import enKimiCodePlans from './en/kimi-code-plans-and-pricing'
import enKimiCodeYolo from './en/kimi-code-yolo-mode'
import enKimiCodeHistory from './en/kimi-code-conversation-history'
import enKimiCodeWindows from './en/kimi-code-on-windows'
import enBestTools from './en/best-tools-to-run-multiple-ai-coding-agents'
import enT3Code from './en/t3-code-vs-codeagentswarm'
import enSuperset from './en/superset-vs-codeagentswarm'
import enPaseo from './en/paseo-vs-codeagentswarm'
import enConductor from './en/conductor-vs-codeagentswarm'
import enClaudeSquad from './en/claude-squad-vs-codeagentswarm'
import enVibeKanban from './en/vibe-kanban-vs-codeagentswarm'
import enNimbalyst from './en/nimbalyst-vs-codeagentswarm'

import enHowToUseGrokBuild from './en/how-to-use-grok-build'
import enGrokBuildVsClaude from './en/grok-build-vs-claude-code'
import enGrokBuildAgentSwarm from './en/grok-build-agent-swarm'
import enGrokBuildPlanMode from './en/grok-build-plan-mode'
import enGrokBuildSubagents from './en/grok-build-subagents-vs-agent-swarm'
import enGrokBuildPricing from './en/grok-build-pricing'
import enGrokBuildWindows from './en/grok-build-on-windows'
import enGrokBuildFromClaude from './en/grok-build-from-claude-code'
import enGrokBuildVsCursor from './en/grok-build-vs-cursor'
import enGrokBuildHeadless from './en/grok-build-headless-ci'
import enGrokBuildHistory from './en/grok-build-conversation-history'
import enCursorAgentAcp from './en/cursor-agent-cli-acp-codeagentswarm'
import enCursorHistory from './en/cursor-cli-conversation-history'
import enCursorSwarm from './en/cursor-agent-swarm'
import enCursorVsClaude from './en/cursor-cli-vs-claude-code'
import enCursorWindows from './en/cursor-cli-on-windows'
import enCursorPricing from './en/cursor-cli-pricing'

// Spanish guides
import esMultipleTerminals from './es/como-usar-varios-terminales-claude-code'
import esHistorialClaudeCode from './es/historial-claude-code'
import esNotificaciones from './es/notificaciones-codeagentswarm'
import esRealTimeChanges from './es/ver-cambios-claude-code-tiempo-real'
import esHistorialCompleteGuide from './es/guia-completa-historial-claude-code'
import esRunMultipleSessions from './es/ejecutar-multiples-sesiones-claude-code'
import esMultipleAccounts from './es/varias-cuentas-claude-code-codex'
import esTipsAndTricks from './es/trucos-y-consejos-claude-code'
import esYoloModeExplained from './es/modo-yolo-claude-code-explicado'
import esClaudeCodeVsCursorVsCodex from './es/claude-code-vs-cursor-vs-codex'
import esBestMcpServers from './es/mejores-servidores-mcp-claude-code'
import esClaudeCodeAgentSwarm from './es/enjambre-de-agentes-claude-code'
import esCodexAgentSwarm from './es/enjambre-de-agentes-codex'
import esAiCliAgentSwarm from './es/enjambre-de-agentes-cli-ia'
import esSkillsMarketplace from './es/marketplace-de-skills-claude-code'
import esTaskManagement from './es/gestion-de-tareas-claude-code'
import esProjectSwitcher from './es/cambio-rapido-de-proyecto-claude-code'
import esAiCommits from './es/mensajes-de-commit-con-ia-claude-code'
import esRunMultipleCodex from './es/ejecutar-multiples-sesiones-codex'
import esComoUsarAntigravity from './es/como-usar-antigravity-cli'
import esEjecutarMultiplesAntigravity from './es/ejecutar-multiples-sesiones-antigravity-cli'
import esAntigravityVsGemini from './es/antigravity-cli-vs-gemini-cli'
import esCodexYolo from './es/modo-yolo-codex'
import esAgentTeams from './es/agent-teams-de-claude-code-vs-codeagentswarm'
import esClaudeGui from './es/interfaz-grafica-claude-code'
import esMultipleChats from './es/varios-chats-de-claude-a-la-vez'
import esClaudeCodeEnWindows from './es/claude-code-en-windows'
import esMejorSetupWindows from './es/mejor-setup-claude-code-windows'
import esCodexVsCursor from './es/codex-cli-vs-cursor'
import esCodexHistory from './es/historial-conversaciones-codex'
import esCodexWindows from './es/codex-cli-en-windows'
import esOpenCodeAgentSwarm from './es/enjambre-de-agentes-opencode'
import esRunMultipleOpenCode from './es/ejecutar-multiples-sesiones-opencode'
import esOpenCodeVsCursor from './es/opencode-vs-cursor'
import esOpenCodeWindows from './es/opencode-en-windows'
import esOpenCodeYolo from './es/modo-yolo-opencode'
import esOpenCodeHistory from './es/historial-conversaciones-opencode'
import esShareSkills from './es/compartir-skills-entre-claude-code-codex-antigravity'
import esGitWorktrees from './es/git-worktrees-para-agentes-de-ia'
import esGitWorktreeVsBranch from './es/git-worktree-vs-rama-agentes-ia-en-paralelo'
import esClaudeDashboard from './es/panel-de-control-claude-code'
import esCodexGui from './es/interfaz-grafica-codex'
import esKimiK3ConClaudeCode from './es/kimi-k3-con-claude-code'
import esComoUsarKimiCode from './es/como-usar-kimi-code'
import esKimiCodeAgentSwarm from './es/enjambre-de-agentes-kimi-code'
import esRunMultipleKimiCode from './es/ejecutar-multiples-sesiones-kimi-code'
import esKimiCodeVsClaudeCode from './es/kimi-code-vs-claude-code'
import esKimiCodePlans from './es/planes-y-precios-de-kimi-code'
import esKimiCodeYolo from './es/modo-yolo-kimi-code'
import esKimiCodeHistory from './es/historial-conversaciones-kimi-code'
import esKimiCodeWindows from './es/kimi-code-en-windows'
import esBestTools from './es/mejores-herramientas-agentes-ia-en-paralelo'
import esT3Code from './es/t3-code-vs-codeagentswarm'
import esSuperset from './es/superset-vs-codeagentswarm'
import esPaseo from './es/paseo-vs-codeagentswarm'
import esConductor from './es/conductor-vs-codeagentswarm'
import esClaudeSquad from './es/claude-squad-vs-codeagentswarm'
import esVibeKanban from './es/vibe-kanban-vs-codeagentswarm'
import esNimbalyst from './es/nimbalyst-vs-codeagentswarm'
import enClaudeCodePlans from './en/claude-code-plans-and-pricing'
import esClaudeCodePlans from './es/planes-y-precios-de-claude-code'
import enCodexPlans from './en/codex-plans-and-pricing'
import esCodexPlans from './es/planes-y-precios-de-codex'
import enOpenCodePlans from './en/opencode-plans-and-pricing'
import esOpenCodePlans from './es/planes-y-precios-de-opencode'
import enAntigravityPlans from './en/antigravity-plans-and-pricing'
import esAntigravityPlans from './es/planes-y-precios-de-antigravity'
import enAntigravityYolo from './en/antigravity-yolo-mode'
import esAntigravityYolo from './es/modo-yolo-antigravity'
import enAntigravityHistory from './en/antigravity-cli-conversation-history'
import esAntigravityHistory from './es/historial-conversaciones-antigravity'
import enAntigravityWindows from './en/antigravity-cli-on-windows'
import esAntigravityWindows from './es/antigravity-cli-en-windows'
import enAntigravitySwarm from './en/antigravity-agent-swarm'
import esAntigravitySwarm from './es/enjambre-de-agentes-antigravity'

import esComoUsarGrokBuild from './es/como-usar-grok-build'
import esGrokBuildVsClaude from './es/grok-build-vs-claude-code'
import esGrokBuildAgentSwarm from './es/enjambre-de-agentes-grok-build'
import esGrokBuildPlanMode from './es/modo-plan-grok-build'
import esGrokBuildSubagents from './es/subagentes-grok-build-vs-enjambre'
import esGrokBuildPricing from './es/precios-y-acceso-grok-build'
import esGrokBuildWindows from './es/grok-build-en-windows'
import esGrokBuildFromClaude from './es/grok-build-desde-claude-code'
import esGrokBuildVsCursor from './es/grok-build-vs-cursor'
import esGrokBuildHeadless from './es/grok-build-headless-ci'
import esGrokBuildHistory from './es/historial-conversaciones-grok-build'
import esCursorAgentAcp from './es/cursor-agent-cli-acp-codeagentswarm'
import esCursorHistory from './es/historial-conversaciones-cursor-cli'
import esCursorSwarm from './es/enjambre-de-agentes-cursor-cli'
import esCursorVsClaude from './es/cursor-cli-vs-claude-code'
import esCursorWindows from './es/cursor-cli-en-windows'
import esCursorPricing from './es/precios-y-uso-cursor-cli'

import enPiSetup from './en/how-to-use-pi-coding-agent'
import esPiSetup from './es/como-usar-pi-coding-agent'
import enPiModels from './en/pi-coding-agent-models-subscriptions'
import esPiModels from './es/pi-coding-agent-modelos-suscripciones'
import enPiComparison from './en/pi-vs-opencode'
import esPiComparison from './es/pi-vs-opencode'
import enPiWindows from './en/pi-coding-agent-on-windows'
import esPiWindows from './es/pi-coding-agent-en-windows'
import enWeeklyLimitBudget from './en/claude-code-weekly-limit-daily-budget'
import esWeeklyLimitBudget from './es/limite-semanal-claude-code-presupuesto-diario'
import enAgentCoordinator from './en/ai-coding-agent-coordinator'
import esAgentCoordinator from './es/coordinador-agentes-ia'
import enAutoKanban from './en/auto-kanban-ai-coding-agents'
import esAutoKanban from './es/kanban-automatico-agentes-ia'
// Release 2.5.0: phone app, screenshots and subagents
import enControlClaudeCodeFromPhone from './en/control-claude-code-from-phone'
import esControlarClaudeCodeDesdeElMovil from './es/controlar-claude-code-desde-el-movil'
import enClaudeCodeMobileApp from './en/claude-code-mobile-app'
import esAppMovilClaudeCode from './es/app-movil-claude-code'
import enCodexMobileApp from './en/codex-mobile-app'
import esAppMovilCodex from './es/app-movil-codex'
import enSendScreenshotToClaudeCode from './en/send-screenshot-to-claude-code'
import esEnviarCapturaAClaudeCode from './es/enviar-captura-a-claude-code'
import enClaudeCodeSubagents from './en/claude-code-subagents'
import esSubagentesClaudeCode from './es/subagentes-claude-code'

// Registry of all guides by locale and slug
export const guides: Record<string, Record<string, Guide>> = {
  en: {
    'swe-2-benchmarks': enSwe2Benchmarks,
    'how-to-use-muse-code': enMuse0,
    'muse-code-on-windows': enMuse1,
    'muse-code-models-pricing-privacy': enMuse2,
    'muse-code-mcp-skills-workflows': enMuse3,
    'muse-wonder-for-coding': enMuseWonder,
    'gpt-6-1-sol-for-coding': enGpt61Sol,
    'how-to-use-devin-cli': enDevin0,
    'devin-cli-on-windows': enDevin1,
    'devin-cli-models-usage-limits': enDevin2,
    'devin-cli-mcp-history': enDevin3,
    'how-to-use-pi-coding-agent': enPiSetup,
    'pi-coding-agent-models-subscriptions': enPiModels,
    'pi-vs-opencode': enPiComparison,
    'pi-coding-agent-on-windows': enPiWindows,
    'claude-code-weekly-limit-daily-budget': enWeeklyLimitBudget,
    'ai-coding-agent-coordinator': enAgentCoordinator,
    'auto-kanban-ai-coding-agents': enAutoKanban,
    // Release 2.5.0: phone app, screenshots and subagents
    'control-claude-code-from-phone': enControlClaudeCodeFromPhone,
    'claude-code-mobile-app': enClaudeCodeMobileApp,
    'codex-mobile-app': enCodexMobileApp,
    'send-screenshot-to-claude-code': enSendScreenshotToClaudeCode,
    'claude-code-subagents': enClaudeCodeSubagents,

    'how-to-use-multiple-claude-code-terminals': enMultipleTerminals,
    'claude-code-history': enClaudeCodeHistory,
    'codeagentswarm-notifications': enNotifications,
    'view-claude-code-changes-real-time': enRealTimeChanges,
    'claude-code-history-complete-guide': enHistoryCompleteGuide,
    'run-multiple-claude-code-sessions': enRunMultipleSessions,
    'multiple-claude-code-accounts': enMultipleAccounts,
    'claude-code-tips-and-tricks': enTipsAndTricks,
    'claude-code-yolo-mode-explained': enYoloModeExplained,
    'claude-code-vs-cursor-vs-codex': enClaudeCodeVsCursorVsCodex,
    'best-mcp-servers-claude-code': enBestMcpServers,
    'claude-code-agent-swarm': enClaudeCodeAgentSwarm,
    'codex-agent-swarm': enCodexAgentSwarm,
    'ai-cli-agent-swarm': enAiCliAgentSwarm,
    'claude-code-skills-marketplace': enSkillsMarketplace,
    'claude-code-task-management': enTaskManagement,
    'claude-code-project-switcher': enProjectSwitcher,
    'ai-commit-messages-claude-code': enAiCommits,
    'run-multiple-codex-sessions': enRunMultipleCodex,
    'how-to-use-antigravity-cli': enHowToUseAntigravity,
    'run-multiple-antigravity-cli-sessions': enRunMultipleAntigravity,
    'antigravity-cli-vs-gemini-cli': enAntigravityVsGemini,
    'codex-yolo-mode': enCodexYolo,
    'claude-code-agent-teams-vs-codeagentswarm': enAgentTeams,
    'claude-code-gui': enClaudeGui,
    'run-multiple-claude-chats': enMultipleChats,
    'claude-code-on-windows': enClaudeCodeOnWindows,
    'best-claude-code-setup-windows': enBestSetupWindows,
    'codex-cli-vs-cursor': enCodexVsCursor,
    'codex-cli-conversation-history': enCodexHistory,
    'codex-cli-on-windows': enCodexWindows,
    'claude-code-on-linux': enClaudeCodeLinux,
    'codex-cli-on-linux': enCodexLinux,
    'claude-code-on-mac': enClaudeCodeMac,
    'codex-cli-on-mac': enCodexMac,
    'how-to-use-codex-cli': enHowToUseCodexCli,
    'opencode-on-linux': enOpencodeOnLinux,
    'kimi-code-on-linux': enKimiCodeOnLinux,
    'antigravity-cli-on-linux': enAntigravityCliOnLinux,
    'antigravity-cli-on-mac': enAntigravityCliOnMac,
    'grok-build-on-linux': enGrokBuildOnLinux,
    'cursor-cli-on-linux': enCursorCliOnLinux,
    'pi-coding-agent-on-linux': enPiCodingAgentOnLinux,
    'devin-cli-on-linux': enDevinCliOnLinux,
    'how-to-use-github-copilot-cli': enCopilot0,
    'github-copilot-cli-models-ai-credits': enCopilot1,
    'github-copilot-cli-on-windows': enCopilot2,
    'github-copilot-cli-on-linux': enCopilot3,
    'github-copilot-cli-mcp-history': enCopilot4,
    'github-copilot-cli-agent-swarm': enCopilot5,
    'github-copilot-cli-yolo-mode': enCopilot6,
    'github-copilot-cli-vs-claude-code': enCopilot7,
    'how-to-use-cline-cli': enCline0,
    'cline-vs-claude-code': enCline1,
    'cline-agent-swarm': enCline2,
    'cline-cli-on-windows-and-linux': enCline3,
    'cline-conversation-history': enCline4,
    'muse-code-on-linux': enMuseCodeOnLinux,
    'opencode-agent-swarm': enOpenCodeAgentSwarm,
    'run-multiple-opencode-sessions': enRunMultipleOpenCode,
    'opencode-vs-cursor': enOpenCodeVsCursor,
    'opencode-on-windows': enOpenCodeWindows,
    'opencode-yolo-mode': enOpenCodeYolo,
    'opencode-conversation-history': enOpenCodeHistory,
    'share-skills-between-claude-code-codex-antigravity': enShareSkills,
    'git-worktrees-for-ai-coding-agents': enGitWorktrees,
    'git-worktree-vs-branch-parallel-ai-agents': enGitWorktreeVsBranch,
    'claude-code-dashboard': enClaudeDashboard,
    'codex-gui': enCodexGui,
    'kimi-k3-with-claude-code': enKimiK3WithClaudeCode,
    'how-to-use-kimi-code': enHowToUseKimiCode,
    'kimi-code-agent-swarm': enKimiCodeAgentSwarm,
    'run-multiple-kimi-code-sessions': enRunMultipleKimiCode,
    'kimi-code-vs-claude-code': enKimiCodeVsClaudeCode,
    'kimi-code-plans-and-pricing': enKimiCodePlans,
    'kimi-code-yolo-mode': enKimiCodeYolo,
    'kimi-code-conversation-history': enKimiCodeHistory,
    'kimi-code-on-windows': enKimiCodeWindows,
    'best-tools-to-run-multiple-ai-coding-agents': enBestTools,
    't3-code-vs-codeagentswarm': enT3Code,
    'superset-vs-codeagentswarm': enSuperset,
    'paseo-vs-codeagentswarm': enPaseo,
    'conductor-vs-codeagentswarm': enConductor,
    'claude-squad-vs-codeagentswarm': enClaudeSquad,
    'vibe-kanban-vs-codeagentswarm': enVibeKanban,
    'nimbalyst-vs-codeagentswarm': enNimbalyst,
    'claude-code-plans-and-pricing': enClaudeCodePlans,
    'codex-plans-and-pricing': enCodexPlans,
    'opencode-plans-and-pricing': enOpenCodePlans,
    'antigravity-plans-and-pricing': enAntigravityPlans,
    'antigravity-yolo-mode': enAntigravityYolo,
    'antigravity-cli-conversation-history': enAntigravityHistory,
    'antigravity-cli-on-windows': enAntigravityWindows,
    'antigravity-agent-swarm': enAntigravitySwarm,
    'how-to-use-grok-build': enHowToUseGrokBuild,
    'grok-build-vs-claude-code': enGrokBuildVsClaude,
    'grok-build-agent-swarm': enGrokBuildAgentSwarm,
    'grok-build-plan-mode': enGrokBuildPlanMode,
    'grok-build-subagents-vs-agent-swarm': enGrokBuildSubagents,
    'grok-build-pricing': enGrokBuildPricing,
    'grok-build-on-windows': enGrokBuildWindows,
    'grok-build-from-claude-code': enGrokBuildFromClaude,
    'grok-build-vs-cursor': enGrokBuildVsCursor,
    'grok-build-headless-ci': enGrokBuildHeadless,
    'grok-build-conversation-history': enGrokBuildHistory,
    'cursor-agent-cli-acp-codeagentswarm': enCursorAgentAcp,
    'cursor-cli-conversation-history': enCursorHistory,
    'cursor-agent-swarm': enCursorSwarm,
    'cursor-cli-vs-claude-code': enCursorVsClaude,
    'cursor-cli-on-windows': enCursorWindows,
    'cursor-cli-pricing': enCursorPricing,
    // Scheduled Conversations (2.5.0)
    'schedule-ai-coding-agents': enScheduled0,
    'schedule-claude-code': enScheduled1,
    'schedule-codex': enScheduled2,
    'schedule-antigravity-cli': enScheduled3,
    'schedule-opencode': enScheduled4,
    'schedule-kimi-code': enScheduled5,
    'schedule-grok-build': enScheduled6,
    'schedule-cursor-agent': enScheduled7,
    'schedule-pi-coding-agent': enScheduled8,
    'schedule-devin-cli': enScheduled9,
    'schedule-muse-code': enScheduled10,
    'schedule-cline': enScheduled11,
    'schedule-github-copilot-cli': enScheduled12,
  },
  es: {
    'swe-2-benchmarks-comparativa': esSwe2Benchmarks,
    'como-usar-muse-code': esMuse0,
    'muse-code-en-windows': esMuse1,
    'muse-code-modelos-precios-privacidad': esMuse2,
    'muse-code-mcp-skills-workflows': esMuse3,
    'muse-wonder-para-programar': esMuseWonder,
    'gpt-6-1-sol-para-programar': esGpt61Sol,
    'como-usar-devin-cli': esDevin0,
    'devin-cli-en-windows': esDevin1,
    'devin-cli-modelos-cuotas': esDevin2,
    'devin-cli-mcp-historial': esDevin3,
    'como-usar-pi-coding-agent': esPiSetup,
    'pi-coding-agent-modelos-suscripciones': esPiModels,
    'pi-vs-opencode': esPiComparison,
    'pi-coding-agent-en-windows': esPiWindows,
    'limite-semanal-claude-code-presupuesto-diario': esWeeklyLimitBudget,
    'coordinador-agentes-ia': esAgentCoordinator,
    'kanban-automatico-agentes-ia': esAutoKanban,
    // Release 2.5.0: phone app, screenshots and subagents
    'controlar-claude-code-desde-el-movil': esControlarClaudeCodeDesdeElMovil,
    'app-movil-claude-code': esAppMovilClaudeCode,
    'app-movil-codex': esAppMovilCodex,
    'enviar-captura-a-claude-code': esEnviarCapturaAClaudeCode,
    'subagentes-claude-code': esSubagentesClaudeCode,

    'como-usar-varios-terminales-claude-code': esMultipleTerminals,
    'historial-claude-code': esHistorialClaudeCode,
    'notificaciones-codeagentswarm': esNotificaciones,
    'ver-cambios-claude-code-tiempo-real': esRealTimeChanges,
    'guia-completa-historial-claude-code': esHistorialCompleteGuide,
    'ejecutar-multiples-sesiones-claude-code': esRunMultipleSessions,
    'varias-cuentas-claude-code-codex': esMultipleAccounts,
    'trucos-y-consejos-claude-code': esTipsAndTricks,
    'modo-yolo-claude-code-explicado': esYoloModeExplained,
    'claude-code-vs-cursor-vs-codex': esClaudeCodeVsCursorVsCodex,
    'mejores-servidores-mcp-claude-code': esBestMcpServers,
    'enjambre-de-agentes-claude-code': esClaudeCodeAgentSwarm,
    'enjambre-de-agentes-codex': esCodexAgentSwarm,
    'enjambre-de-agentes-cli-ia': esAiCliAgentSwarm,
    'marketplace-de-skills-claude-code': esSkillsMarketplace,
    'gestion-de-tareas-claude-code': esTaskManagement,
    'cambio-rapido-de-proyecto-claude-code': esProjectSwitcher,
    'mensajes-de-commit-con-ia-claude-code': esAiCommits,
    'ejecutar-multiples-sesiones-codex': esRunMultipleCodex,
    'como-usar-antigravity-cli': esComoUsarAntigravity,
    'ejecutar-multiples-sesiones-antigravity-cli': esEjecutarMultiplesAntigravity,
    'antigravity-cli-vs-gemini-cli': esAntigravityVsGemini,
    'modo-yolo-codex': esCodexYolo,
    'agent-teams-de-claude-code-vs-codeagentswarm': esAgentTeams,
    'interfaz-grafica-claude-code': esClaudeGui,
    'varios-chats-de-claude-a-la-vez': esMultipleChats,
    'claude-code-en-windows': esClaudeCodeEnWindows,
    'mejor-setup-claude-code-windows': esMejorSetupWindows,
    'codex-cli-vs-cursor': esCodexVsCursor,
    'historial-conversaciones-codex': esCodexHistory,
    'codex-cli-en-windows': esCodexWindows,
    'claude-code-en-linux': esClaudeCodeLinux,
    'codex-cli-en-linux': esCodexLinux,
    'claude-code-en-mac': esClaudeCodeMac,
    'codex-cli-en-mac': esCodexMac,
    'como-usar-codex-cli': esComoUsarCodexCli,
    'opencode-en-linux': esOpencodeEnLinux,
    'kimi-code-en-linux': esKimiCodeEnLinux,
    'antigravity-cli-en-linux': esAntigravityCliEnLinux,
    'antigravity-cli-en-mac': esAntigravityCliEnMac,
    'grok-build-en-linux': esGrokBuildEnLinux,
    'cursor-cli-en-linux': esCursorCliEnLinux,
    'pi-coding-agent-en-linux': esPiCodingAgentEnLinux,
    'devin-cli-en-linux': esDevinCliEnLinux,
    'como-usar-github-copilot-cli': esCopilot0,
    'github-copilot-cli-modelos-creditos-ia': esCopilot1,
    'github-copilot-cli-en-windows': esCopilot2,
    'github-copilot-cli-en-linux': esCopilot3,
    'github-copilot-cli-mcp-historial': esCopilot4,
    'enjambre-de-agentes-github-copilot-cli': esCopilot5,
    'modo-yolo-github-copilot-cli': esCopilot6,
    'github-copilot-cli-vs-claude-code': esCopilot7,
    'como-usar-cline-cli': esCline0,
    'cline-vs-claude-code': esCline1,
    'enjambre-de-agentes-cline': esCline2,
    'cline-cli-en-windows-y-linux': esCline3,
    'historial-conversaciones-cline': esCline4,
    'muse-code-en-linux': esMuseCodeEnLinux,
    'enjambre-de-agentes-opencode': esOpenCodeAgentSwarm,
    'ejecutar-multiples-sesiones-opencode': esRunMultipleOpenCode,
    'opencode-vs-cursor': esOpenCodeVsCursor,
    'opencode-en-windows': esOpenCodeWindows,
    'modo-yolo-opencode': esOpenCodeYolo,
    'historial-conversaciones-opencode': esOpenCodeHistory,
    'compartir-skills-entre-claude-code-codex-antigravity': esShareSkills,
    'git-worktrees-para-agentes-de-ia': esGitWorktrees,
    'git-worktree-vs-rama-agentes-ia-en-paralelo': esGitWorktreeVsBranch,
    'panel-de-control-claude-code': esClaudeDashboard,
    'interfaz-grafica-codex': esCodexGui,
    'kimi-k3-con-claude-code': esKimiK3ConClaudeCode,
    'como-usar-kimi-code': esComoUsarKimiCode,
    'enjambre-de-agentes-kimi-code': esKimiCodeAgentSwarm,
    'ejecutar-multiples-sesiones-kimi-code': esRunMultipleKimiCode,
    'kimi-code-vs-claude-code': esKimiCodeVsClaudeCode,
    'planes-y-precios-de-kimi-code': esKimiCodePlans,
    'modo-yolo-kimi-code': esKimiCodeYolo,
    'historial-conversaciones-kimi-code': esKimiCodeHistory,
    'kimi-code-en-windows': esKimiCodeWindows,
    'mejores-herramientas-agentes-ia-en-paralelo': esBestTools,
    't3-code-vs-codeagentswarm': esT3Code,
    'superset-vs-codeagentswarm': esSuperset,
    'paseo-vs-codeagentswarm': esPaseo,
    'conductor-vs-codeagentswarm': esConductor,
    'claude-squad-vs-codeagentswarm': esClaudeSquad,
    'vibe-kanban-vs-codeagentswarm': esVibeKanban,
    'nimbalyst-vs-codeagentswarm': esNimbalyst,
    'planes-y-precios-de-claude-code': esClaudeCodePlans,
    'planes-y-precios-de-codex': esCodexPlans,
    'planes-y-precios-de-opencode': esOpenCodePlans,
    'planes-y-precios-de-antigravity': esAntigravityPlans,
    'modo-yolo-antigravity': esAntigravityYolo,
    'historial-conversaciones-antigravity': esAntigravityHistory,
    'antigravity-cli-en-windows': esAntigravityWindows,
    'enjambre-de-agentes-antigravity': esAntigravitySwarm,
    'como-usar-grok-build': esComoUsarGrokBuild,
    'grok-build-vs-claude-code': esGrokBuildVsClaude,
    'enjambre-de-agentes-grok-build': esGrokBuildAgentSwarm,
    'modo-plan-grok-build': esGrokBuildPlanMode,
    'subagentes-grok-build-vs-enjambre': esGrokBuildSubagents,
    'precios-y-acceso-grok-build': esGrokBuildPricing,
    'grok-build-en-windows': esGrokBuildWindows,
    'grok-build-desde-claude-code': esGrokBuildFromClaude,
    'grok-build-vs-cursor': esGrokBuildVsCursor,
    'grok-build-headless-ci': esGrokBuildHeadless,
    'historial-conversaciones-grok-build': esGrokBuildHistory,
    'cursor-agent-cli-acp-codeagentswarm': esCursorAgentAcp,
    'historial-conversaciones-cursor-cli': esCursorHistory,
    'enjambre-de-agentes-cursor-cli': esCursorSwarm,
    'cursor-cli-vs-claude-code': esCursorVsClaude,
    'cursor-cli-en-windows': esCursorWindows,
    'precios-y-uso-cursor-cli': esCursorPricing,
    // Scheduled Conversations (2.5.0)
    'tareas-programadas-agentes-ia': esScheduled0,
    'tareas-programadas-claude-code': esScheduled1,
    'tareas-programadas-codex': esScheduled2,
    'tareas-programadas-antigravity-cli': esScheduled3,
    'tareas-programadas-opencode': esScheduled4,
    'tareas-programadas-kimi-code': esScheduled5,
    'tareas-programadas-grok-build': esScheduled6,
    'tareas-programadas-cursor-agent': esScheduled7,
    'tareas-programadas-pi-coding-agent': esScheduled8,
    'tareas-programadas-devin-cli': esScheduled9,
    'tareas-programadas-muse-code': esScheduled10,
    'tareas-programadas-cline': esScheduled11,
    'tareas-programadas-github-copilot-cli': esScheduled12,
  },
}

// Get a guide by locale and slug
export function getGuide(locale: string, slug: string): Guide | null {
  return guides[locale]?.[slug] ?? null
}

// Get all guide slugs for a locale (for static generation)
export function getGuideSlugs(locale: string): string[] {
  return Object.keys(guides[locale] ?? {})
}

// Get all guides for a locale
export function getAllGuides(locale: string): Guide[] {
  return Object.values(guides[locale] ?? {})
}

// Check if a slug exists for a locale
export function guideExists(locale: string, slug: string): boolean {
  return !!guides[locale]?.[slug]
}

export { extractTOC } from './types'
export type { Guide, GuideMeta, GuideSection, ContentBlock, FAQItem } from './types'
