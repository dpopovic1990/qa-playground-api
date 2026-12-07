import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface ModuleCardProps {
    title: string
    description: string
    path: string
    icon: LucideIcon
    status?: string
}

export default function ModuleCard({
    title,
    description,
    path,
    icon: Icon,
    status = 'Coming soon',
}: ModuleCardProps) {
    return (
        <Link
            to={path}
            className="group block rounded-xl border
                 border-slate-800 bg-[#141f30] p-6
                 transition-colors hover:border-teal-500/50
                 focus-visible:outline-2
                 focus-visible:outline-teal-400"
        >
            <div className="mb-5 flex items-center justify-between">

                <div className="rounded-lg bg-teal-400/10 p-3">
                    <Icon
                        size={24}
                        className="text-teal-400"
                        aria-hidden="true"
                    />
                </div>

                <ArrowRight
                    size={20}
                    aria-hidden="true"
                    className="text-slate-500 transition-colors
                     group-hover:text-teal-400"
                />

            </div>

            <h2 className="mb-2 text-xl font-semibold text-white">
                {title}
            </h2>

            <p className="mb-5 text-sm leading-relaxed text-slate-400">
                {description}
            </p>

            <span
                className={`rounded-full px-3 py-1 text-xs ${status === 'Coming soon'
                        ? 'bg-slate-800 text-slate-300'
                        : 'bg-teal-400/10 text-teal-300'
                    }`}
            >
                {status}
            </span>

        </Link>
    )
}