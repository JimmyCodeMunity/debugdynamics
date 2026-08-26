/**
 * Maps a stored icon name (string) to a Lucide React component.
 * Falls back by category, then to a generic wrench.
 */
import {
    Code2, Cloud, BrainCircuit, Monitor, Smartphone, Database,
    Globe, Shield, Zap, Server, Cpu, Bot, BarChart3, Layers,
    Workflow, GitBranch, Boxes, Wrench, Settings, Lock,
    Headphones, Plug, LineChart, FileCode2, PenTool,
} from 'lucide-react'

export const ICON_OPTIONS = [
    { name: 'Code2', label: 'Custom Dev', Icon: Code2 },
    { name: 'Cloud', label: 'Cloud', Icon: Cloud },
    { name: 'BrainCircuit', label: 'AI / ML', Icon: BrainCircuit },
    { name: 'Monitor', label: 'Web', Icon: Monitor },
    { name: 'Smartphone', label: 'Mobile', Icon: Smartphone },
    { name: 'Database', label: 'Database', Icon: Database },
    { name: 'Globe', label: 'Internet', Icon: Globe },
    { name: 'Shield', label: 'Security', Icon: Shield },
    { name: 'Zap', label: 'Performance', Icon: Zap },
    { name: 'Server', label: 'Server', Icon: Server },
    { name: 'Cpu', label: 'Hardware', Icon: Cpu },
    { name: 'Bot', label: 'Automation', Icon: Bot },
    { name: 'BarChart3', label: 'Analytics', Icon: BarChart3 },
    { name: 'Layers', label: 'Layers', Icon: Layers },
    { name: 'Workflow', label: 'Workflow', Icon: Workflow },
    { name: 'GitBranch', label: 'DevOps', Icon: GitBranch },
    { name: 'Boxes', label: 'Packages', Icon: Boxes },
    { name: 'Wrench', label: 'Tools', Icon: Wrench },
    { name: 'Settings', label: 'Config', Icon: Settings },
    { name: 'Lock', label: 'Security', Icon: Lock },
    { name: 'Headphones', label: 'Support', Icon: Headphones },
    { name: 'Plug', label: 'Integration', Icon: Plug },
    { name: 'LineChart', label: 'Reports', Icon: LineChart },
    { name: 'FileCode2', label: 'Code File', Icon: FileCode2 },
    { name: 'PenTool', label: 'Design', Icon: PenTool },
]

const ICON_MAP = Object.fromEntries(ICON_OPTIONS.map(o => [o.name, o.Icon]))

const CATEGORY_DEFAULTS = {
    software: Code2,
    cloud: Cloud,
    ai: BrainCircuit,
    web: Monitor,
    mobile: Smartphone,
    database: Database,
    other: Wrench,
}

/**
 * Returns the Lucide component for a stored icon name.
 * Falls back to category default, then Wrench.
 */
export function getServiceIcon(iconName, category) {
    if (iconName && ICON_MAP[iconName]) return ICON_MAP[iconName]
    return CATEGORY_DEFAULTS[category] || Wrench
}
