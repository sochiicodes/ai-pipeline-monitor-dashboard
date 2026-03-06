"use client"

import { statusConfig } from "@/config";
import { AIJob } from "@/types";
import { useEffect, useState } from "react";

export default function AIJobCard({jobs}: {jobs: AIJob}) {
  const [width, setWidth] = useState(0)

  useEffect(() =>{
    setWidth(Math.min((jobs.tokensUsed / jobs.tokensTotal) * 100, 100))
  },[jobs.tokensUsed, jobs.tokensTotal])

  return (
    <section className="w-[29vw] bg-card border border-border py-6 px-8 rounded-xl flex flex-col items-start gap-4 hover:border-border-hover transition-all duration-2s">
      <header className="w-full space-y-1">
        <section className="flex justify-between w-full">
        <h1 className="text-sm">{jobs.jobName}</h1>
        <button  className={`${statusConfig[jobs.status].bgColor} text-white text-xs px-3 py-1 rounded-4xl cursor-pointer flex items-center justify-center max-h-[25px]`}>
          <section className="flex justify-center items-center gap-2"> 
          {statusConfig[jobs.status].label==="Running"? (<span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>): <span> • </span>}
            {statusConfig[jobs.status].label}
          </section>
        </button>
        </section>
        <h5 className="text-text-secondary text-xs"> {jobs.model}</h5> 
      </header>
      
      <section className="w-full flex flex-col gap-2">
        <section className="flex justify-between w-full">
          <section className="text-text-secondary text-xs">Tokens used</section>
          <p className="text-xs">{jobs.tokensUsed} / {jobs.tokensTotal}</p>
        </section>
        <section className="w-full h-[6px] bg-surface rounded-4xl overflow-hidden">
          <div 
            className="h-full bg-accent rounded-4xl transition-all duration-2s"
            style={{
              width: `${width}%`
            }}
            ></div>
        </section>
      </section>
      <footer className="flex justify-between w-full">
        <section className="text-text-secondary text-xs">{jobs.tier}</section>
        <p className="text-text-faint text-xs">#{jobs.id}</p>
      </footer>
    </section>
  );
}
