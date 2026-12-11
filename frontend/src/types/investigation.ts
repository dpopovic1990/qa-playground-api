export interface InvestigationNotes {
    expectedBehavior: string
    actualBehavior: string
    technicalEvidence: string
    hypothesis: string
    conclusion: string
    furtherInvestigation: string
}

export type InvestigationNoteField =
    keyof InvestigationNotes

export type TaskInvestigationNotes =
    Record<string, InvestigationNotes>