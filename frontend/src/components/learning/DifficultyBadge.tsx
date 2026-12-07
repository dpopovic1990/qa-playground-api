import type { Difficulty } from '../../types/learning'

interface DifficultyBadgeProps {
    difficulty: Difficulty
}

const difficultyStyles: Record<Difficulty, string> = {
    beginner: 'bg-emerald-400/10 text-emerald-300',
    intermediate: 'bg-amber-400/10 text-amber-300',
    advanced: 'bg-rose-400/10 text-rose-300',
}

export default function DifficultyBadge({
    difficulty,
}: DifficultyBadgeProps) {
    return (
        <span
            className={`inline-flex rounded-full px-3 py-1
                  text-xs font-medium capitalize
                  ${difficultyStyles[difficulty]}`}
        >
            {difficulty}
        </span>
    )
}