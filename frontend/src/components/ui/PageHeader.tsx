interface PageHeaderProps {
    title: string
    description: string
    eyebrow?: string
}

export default function PageHeader({
    title,
    description,
    eyebrow,
}: PageHeaderProps) {
    return (
        <header className="mb-8">

            {eyebrow && (
                <p className="mb-3 text-xs font-semibold
                      uppercase tracking-widest text-teal-400">
                    {eyebrow}
                </p>
            )}

            <h1 className="mb-3 text-3xl font-bold
                     tracking-tight text-white md:text-4xl">
                {title}
            </h1>

            <p className="max-w-3xl leading-relaxed text-slate-400">
                {description}
            </p>

        </header>
    )
}