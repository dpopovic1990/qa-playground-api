import { Suspense, useState } from 'react'
import { Outlet } from 'react-router-dom'

import Header from './Header'
import Sidebar from './Sidebar'
import PageLoader from '../ui/PageLoader'

export default function AppLayout() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="min-h-screen bg-[#0b1220] text-slate-200">

            <a
                href="#main-content"
                className="sr-only focus:not-sr-only
                   focus:absolute focus:z-50
                   focus:bg-teal-400 focus:p-3
                   focus:text-slate-950"
            >
                Skip to main content
            </a>

            <div className="flex min-h-screen">

                <div className="sticky top-0 hidden h-screen lg:block">
                    <Sidebar />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">

                    <Header
                        menuOpen={menuOpen}
                        onMenuToggle={() => setMenuOpen((open) => !open)}
                    />

                    {menuOpen && (
                        <div className="border-b border-slate-800 lg:hidden">
                            <Sidebar
                                onNavigate={() => setMenuOpen(false)}
                            />
                        </div>
                    )}

                    <main
                        id="main-content"
                        tabIndex={-1}
                        className="flex-1 p-4 outline-none
                       sm:p-6 lg:p-8"
                    >
                        <div className="mx-auto max-w-7xl">
                            <Suspense fallback={<PageLoader />}>
                                <Outlet />
                            </Suspense>
                        </div>
                    </main>

                    <footer className="border-t border-slate-800
                             px-6 py-5 text-xs text-slate-400">
                        Open-source technical QA learning platform
                        {' · '}
                        MIT License
                    </footer>

                </div>
            </div>
        </div>
    )
}