import { AIJob, JobStatus } from "./type";

export const jobs: AIJob[] =[
        { id: "1", jobName: "Summarise Q3 report", model: "claude-sonnet", tokensUsed: 3200, status: JobStatus.Running,  tier: ModelTier.Pro  },
        { id: "2", jobName: "Generate ad copy",     model: "claude-haiku",  tokensUsed: 800,  status: JobStatus.Failed,   tier: ModelTier.Free },
      ]