"use client"
import { useMemo, useState } from "react";

import AIJobCard from "@/components/AIJobCard";
import AIJobFilter from "@/components/AIJobFilter";
import { jobs } from "@/config";
import { AIJob, JobFilter, statusCategory } from "@/types";




export default function Home() {
  const [selectedStatus, setSelectedStatus] = useState<JobFilter>("All")

  const {filteredJobs,statusCounts} = useMemo(() =>{
    const counts: Record<string, number> = {All: jobs.length}

    let filtered: AIJob[] = []

    jobs.forEach ((job) =>{
      counts[job.status] = (counts[job.status] || 0) + 1

      if(selectedStatus === "All" || job.status === selectedStatus){
        filtered.push(job)
      }
    })

   return {filteredJobs: filtered, statusCounts: counts} 
  },[selectedStatus, jobs])



  const handleClick = (status: JobFilter) => {
    if (status === "All") {
      setSelectedStatus("All")
    } else {
      setSelectedStatus(status)
    }
  }

  return (
    <div className="flex items-center justify-center font-mono text-text-primary">
      <main className="flex gap-8 w-full flex-col items-center justify-between py-16 px-16  sm:items-start">
        <header className="flex flex-col gap-2">
          <h5 className="text-xs font-bold text-accent">SAAS PLATFORM</h5>
          <h5 className="text-3xl font-bold text-text-primary">AI Pipeline Monitor</h5>
          <div className="text-text-faint text-xs">
            <span>{jobs.length} Jobs running</span> •  
            <span> {filteredJobs.length} Matching filter</span>
          </div>
        </header>
        <div className="flex gap-2">
          {
            statusCategory.map((cat, index)=>(
              <AIJobFilter 
                title={cat} 
                catTotal={statusCounts[cat]} 
                key={index}
                handleClick={() =>handleClick(cat as JobFilter)}
              /> 
            ))
          }
        </div>
        <section className="flex flex-wrap gap-4">
          {
            filteredJobs.map((job) =>(
              <AIJobCard jobs={job} key={job.id}/>
            ))
          }
        </section>
      </main>
    </div>
  );
}
