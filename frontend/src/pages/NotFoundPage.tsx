import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
    return (
        <section className="flex min-h-[60vh] flex-col
                        items-center justify-center text-center">

            <p className="mb-4 text-6xl font-bold text-teal-400">
                404
            </p>

            <h1 className="mb-3 text-2xl font-semibold text-white">
                Page not found
            </h1>

            <p className="mb-8 text-slate-400">
                The requested page does not exist.
            </p>

            <Link
                to="/"
                className="flex items-center gap-2 rounded-lg
                   bg-teal-400 px-5 py-3 text-sm
                   font-semibold text-slate-950
                   hover:bg-teal-300"
            >
                <ArrowLeft size={18} aria-hidden="true" />
                Back to dashboard
            </Link>

        </section>
    )
}