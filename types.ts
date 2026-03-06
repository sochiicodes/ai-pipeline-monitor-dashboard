export enum JobStatus {
    Queued = "QUEUED",
    Running = "RUNNING",
    Completed = "COMPLETED",
    Failed = "FAILED",
    Canclelled = "CANCELLED"
}

export enum ModelTier {
    Free = "🆓 FREE",
    Pro = "⚡PRO",
    Enterprise = "🏢 ENTERPRISE",
    Custom = "🛠️ CUSTOM",
}

export interface AIJob{
    id: string
    jobName: string
    model: string
    tokensUsed: number
    tokensTotal: number
    status: JobStatus
    tier: ModelTier
}

export type JobFilter = "All" | JobStatus

export const statusCategory = ["All",...Array.from(Object.values(JobStatus))]
