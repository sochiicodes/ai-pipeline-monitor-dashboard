import { AIJob, JobStatus, ModelTier } from "./types";

export const jobs: AIJob[] =[
        { id: "1", jobName: "Summarise Q3 report",      model: "claude-sonnet", tokensUsed: 3200,   tokensTotal: 5000,   status: JobStatus.Running,    tier: ModelTier.Pro  },
        { id: "2", jobName: "Generate Ad copy",         model: "claude-haiku",  tokensUsed: 800,    tokensTotal: 2000,   status: JobStatus.Failed,     tier: ModelTier.Free },
        { id: "3", jobName: "Translate Legal Docs",     model: "claude-opus",   tokensUsed: 7800,   tokensTotal: 12000,  status: JobStatus.Completed,  tier: ModelTier.Enterprise  },
        { id: "4", jobName: "Customer Support Reply",   model: "claude-haiku",  tokensUsed: 0,      tokensTotal: 2000,   status: JobStatus.Queued,     tier: ModelTier.Free },
        { id: "5", jobName: "Code Review Assistant",    model: "claude-sonnet", tokensUsed: 2100,   tokensTotal: 5000,   status: JobStatus.Running,    tier: ModelTier.Pro  },
        { id: "6", jobName: "Fine-tune Prompt Set",     model: "claude-custom", tokensUsed: 5500,   tokensTotal: 10000,  status: JobStatus.Completed,  tier: ModelTier.Custom },
        { id: "7", jobName: "Sentiment Analysis Batch", model: "claude-haiku",  tokensUsed: 400,    tokensTotal: 2000,   status: JobStatus.Canclelled, tier: ModelTier.Free  },
    ]