import { NavLink } from 'react-router-dom'
import { Terminal } from 'lucide-react'
import { navigationItems } from '../../config/navigation'

interface SidebarProps {
    onNavigate?: () => void
}

export default function Sidebar({
    onNavigate,
}: SidebarProps) {
    return (
        <aside className="flex h-full w-64 shrink-0 flex-col
                      border-r border-slate-800 bg-[#101a2a]">

            <div className="border-b border-slate-800 p-6">
                <NavLink
                    to="/"
                    onClick={onNavigate}
                    className="flex items-center gap-3"
                >
                    <div className="rounded-lg bg-teal-400/10 p-2.5">
                        <Terminal
                            size={24}
                            className="text-teal-400"
                            aria-hidden="true"
                        />
                    </div>

                    <div>
                        <p className="font-bold text-white">
                            QA Playground
                        </p>

                        <p className="text-xs text-slate-400">
                            Technical QA Platform
                        </p>
                    </div>
                </NavLink>
            </div>

            <nav
                aria-label="Main navigation"
                className="flex-1 overflow-y-auto p-4"
            >
                <p className="mb-4 px-3 text-xs font-semibold
                      uppercase tracking-widest text-slate-400">
                    Workspace
                </p>

                <div className="space-y-1">
                    {navigationItems.map((item) => {
                        const Icon = item.icon

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/'}
                                onClick={onNavigate}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg
                   px-3 py-3 text-sm font-medium
                   transition-colors focus-visible:outline-2
                   focus-visible:outline-teal-400 ${isActive
                                        ? 'bg-teal-400/10 text-teal-400'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }`
                                }
                            >
                                <Icon size={19} aria-hidden="true" />
                                <span>{item.label}</span>
                            </NavLink>
                        )
                    })}
                </div>
            </nav>

            <div className="border-t border-slate-800 p-5">
                <p className="text-xs text-slate-400">
                    Learning Platform
                </p>

                <p className="mt-1 text-xs text-slate-400">
                    v0.2.0 · MIT License
                </p>
            </div>
        </aside>
    )
}