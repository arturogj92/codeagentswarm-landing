import { Monitor, Smartphone, Network, Layout, History, Bell, GitBranch } from 'lucide-react'
import { cdnVideo } from '@/lib/cdn'

// The two home layouts use the same seven product recordings.
export const featureClips = [
  { id: 1, key: 'multiTerminal', src: cdnVideo('feature-overview-2612b.mp4'), icon: Monitor, duration: '0:21' },
  { id: 2, key: 'mobile', src: cdnVideo('feature-mobile-2612.mp4'), icon: Smartphone, duration: '0:18' },
  { id: 3, key: 'coordinator', src: cdnVideo('feature-coordinator-2612.mp4'), icon: Network, duration: '0:26' },
  { id: 4, key: 'kanban', src: cdnVideo('feature-kanban-2612.mp4'), icon: Layout, duration: '0:17' },
  { id: 5, key: 'conversationHistory', src: cdnVideo('feature-history-2612.mp4'), icon: History, duration: '0:21' },
  { id: 6, key: 'notifications', src: cdnVideo('feature-notifications-2612.mp4'), icon: Bell, duration: '0:17' },
  { id: 7, key: 'git', src: cdnVideo('feature-git-2612.mp4'), icon: GitBranch, duration: '0:32' },
] as const
