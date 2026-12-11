import { LoaderCircle } from 'lucide-react'

export default function PageLoader() {
    return (
        <div
            role="status"
            className="flex min-h-[50vh] flex-col
                 items-center justify-center gap-4"
        >
            <LoaderCircle
                size={32}
                aria-hidden="true"
                className="animate-spin text-teal-400
                   motion-reduce:animate-none"
            />

            <p className="text-sm text-slate-400">
                Loading content...
            </p>
        </div>
    )
}