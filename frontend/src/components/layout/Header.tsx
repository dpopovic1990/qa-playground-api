import { Menu, GitFork, BookOpen } from 'lucide-react'

interface HeaderProps {
    onMenuToggle: () => void
    menuOpen: boolean
}

export default function Header({
    onMenuToggle,
    menuOpen,
}: HeaderProps) {
    return (
        <header className="flex min-h-16 items-center
                       justify-between gap-4 border-b
                       border-slate-800 bg-[#0b1220]
                       px-4 md:px-8">

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                    onClick={onMenuToggle}
                    className="rounded-lg p-2 text-slate-400
                     hover:bg-slate-800 hover:text-white
                     focus-visible:outline-2
                     focus-visible:outline-teal-400 lg:hidden"
                >
                    <Menu size={24} aria-hidden="true" />
                </button>

                <span className="text-sm font-medium text-slate-300">
                    Learning Workspace
                </span>
            </div>

            <div className="flex items-center gap-4">
                <a
                    href="http://localhost:3000/api-docs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm
                     text-slate-400 hover:text-teal-400"
                >
                    <BookOpen size={18} aria-hidden="true" />
                    <span className="hidden sm:inline">Swagger</span>
                    <span className="sr-only sm:hidden">Swagger</span>
                </a>

                <a
                    href="https://github.com/dpopovic1990/qa-playground-api"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub repository"
                    className="text-slate-400 hover:text-teal-400"
                >
                    <GitFork size={21} aria-hidden="true" />
                </a>
            </div>
        </header>
    )
}