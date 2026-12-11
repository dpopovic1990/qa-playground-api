import type {
    InvestigationNotes,
} from '../types/investigation'

export function createEmptyInvestigationNotes():
    InvestigationNotes {
    return {
        expectedBehavior: '',
        actualBehavior: '',
        technicalEvidence: '',
        hypothesis: '',
        conclusion: '',
        furtherInvestigation: '',
    }
}

export function countFilledFields(
    notes: InvestigationNotes
): number {
    return Object.values(notes).filter(
        (value) => value.trim().length > 0
    ).length
}

export function hasInvestigationNotes(
    notes: InvestigationNotes
): boolean {
    return countFilledFields(notes) > 0
}

export function formatInvestigationSummary(
    taskTitle: string,
    notes: InvestigationNotes
): string {
    const sections = [
        ['Expected behavior', notes.expectedBehavior],
        ['Actual behavior', notes.actualBehavior],
        ['Technical evidence', notes.technicalEvidence],
        ['Hypothesis', notes.hypothesis],
        ['Conclusion', notes.conclusion],
        ['Further investigation', notes.furtherInvestigation],
    ]

    return [
        `# Investigation: ${taskTitle}`,
        ...sections.map(([title, value]) =>
            `## ${title}\n\n${value.trim() || 'Not recorded.'}`
        ),
    ].join('\n\n')
}