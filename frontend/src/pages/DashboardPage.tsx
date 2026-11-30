import PageHeader from '../components/ui/PageHeader'
import ModuleCard from '../components/ui/ModuleCard'
import { navigationItems } from '../config/navigation'

const learningModules = navigationItems.filter(
    (item) =>
        item.path !== '/' &&
        item.path !== '/progress' &&
        item.path !== '/resources'
)

export default function DashboardPage() {
    return (
        <div>

            <PageHeader
                eyebrow="Your learning workspace"
                title="Build your technical QA skills."
                description="Learn how to test, investigate and understand
                     real backend systems through practical
                     exercises and technical QA challenges."
            />

            <section
                aria-label="Learning modules"
                className="grid gap-5 md:grid-cols-2"
            >
                {learningModules.map((module) => (
                    <ModuleCard
                        key={module.path}
                        title={module.label}
                        description={module.description}
                        path={module.path}
                        icon={module.icon}
                    />
                ))}
            </section>

            <section className="mt-8 rounded-xl border
                          border-slate-800 bg-[#141f30] p-6">

                <h2 className="mb-3 text-lg font-semibold text-white">
                    More than API testing
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed
                      text-slate-400">
                    Technical quality assurance is not only about
                    validating responses. It is about understanding
                    how systems behave, identifying unexpected
                    results, collecting evidence and investigating
                    potential root causes.
                </p>

            </section>

        </div>
    )
}