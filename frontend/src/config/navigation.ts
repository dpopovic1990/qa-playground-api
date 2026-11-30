import {
    LayoutDashboard,
    BookOpen,
    Target,
    Bug,
    Gauge,
    ChartNoAxesColumn,
    Library,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
    label: string
    path: string
    icon: LucideIcon
    description: string
}

export const navigationItems: NavigationItem[] = [
    {
        label: 'Dashboard',
        path: '/',
        icon: LayoutDashboard,
        description: 'Your technical QA learning workspace.',
    },
    {
        label: 'Learning Paths',
        path: '/learning',
        icon: BookOpen,
        description: 'Develop practical technical QA skills.',
    },
    {
        label: 'QA Challenges',
        path: '/challenges',
        icon: Target,
        description: 'Investigate real-world testing scenarios.',
    },
    {
        label: 'Bug Lab',
        path: '/bug-lab',
        icon: Bug,
        description: 'Explore intentionally introduced defects.',
    },
    {
        label: 'Performance Lab',
        path: '/performance-lab',
        icon: Gauge,
        description: 'Investigate backend performance bottlenecks.',
    },
    {
        label: 'My Progress',
        path: '/progress',
        icon: ChartNoAxesColumn,
        description: 'Track your technical learning journey.',
    },
    {
        label: 'Resources',
        path: '/resources',
        icon: Library,
        description: 'Explore documentation and testing tools.',
    },
]