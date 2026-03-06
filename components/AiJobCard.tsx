

import { AIJob } from "@/types";

export default function AIJobCard({jobs}: {jobs: AIJob}) {
  return (
    <section className="w-[29vw] bg-card border border-border py-6 px-8 rounded-xl flex flex-col items-start gap-4 hover:border-border-hover transition-all duration-2s">
      <header className="w-full space-y-1">
        <section className="flex justify-between w-full">
        <h1 className="text-sm">{jobs.jobName}</h1>
        <button  className=" text-white text-xs bg-status-running px-3 py-1 rounded-4xl cursor-pointer flex items-center justify-center max-h-[25px]">
          <h1><section> <span> • </span> {jobs.status}</section></h1>
        </button>
        </section>
        <h5 className="text-text-secondary text-xs"> {jobs.model}</h5> 
      </header>
      
      <section className="w-full flex flex-col gap-2">
        <section className="flex justify-between w-full">
          <section className="text-text-secondary text-xs">Tokens used</section>
          <p className="text-xs">{jobs.tokensUsed} / 4,000</p>
        </section>
        <section className="w-full h-[6px] bg-surface rounded-4xl overflow-hidden gap-2">
          <div className="w-[50%] h-full bg-accent round-4xl"></div>
        </section>
      </section>
      <footer className="flex justify-between w-full">
        <section className="text-text-secondary text-xs">{jobs.tier}</section>
        <p className="text-text-faint text-xs">#{jobs.id}</p>
      </footer>
    </section>
  );
}
