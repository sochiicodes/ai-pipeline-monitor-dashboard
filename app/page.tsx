"use client"
import { useMemo, useState } from "react";

import AIJobCard from "@/components/AIJobCard";
import AIJobFilter from "@/components/AIJobFilter";
import { jobs } from "@/config";
import { AIJob, JobFilter, JobStatus } from "@/types";




export default function Home() {
  const [selectedStatus, setSelectedStatus] = useState<JobFilter | "all">("all")

  const filteredStatus = useMemo(() =>{
    jobs.filter(()=>{
      const matchesStatus = status === "all" || Object.values(JobStatus)

      return matchesStatus
    })
    
  },[selectedStatus])

  return (
    <div className="flex items-center justify-center font-mono text-text-primary">
      <main className="flex gap-8 w-full flex-col items-center justify-between py-16 px-16  sm:items-start">
        <header className="flex flex-col gap-2">
          <h5 className="text-xs font-bold text-accent">SAAS PLATFORM</h5>
          <h5 className="text-3xl font-bold text-text-primary">AI Pipeline Monitor</h5>
          <div className="text-text-faint text-xs">
            <span>10  Jobs running</span> •  
            <span> 7 Matching filter</span>
          </div>
        </header>
        <AIJobFilter/>
        <section className="flex flex-wrap gap-4">
          {
            jobs.map((job, index) =>(
              <AIJobCard jobs={job} key={job.id}/>
            ))
          }
        </section>
      </main>
    </div>
  );
}
