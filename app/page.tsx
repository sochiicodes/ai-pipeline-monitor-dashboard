import AIJobCard from "@/components/AiJobCard";
import AIJobFilter from "@/components/AiJobFilter";



export default function Home() {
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
          <AIJobCard/><AIJobCard/><AIJobCard/><AIJobCard/><AIJobCard/><AIJobCard/>
        </section>
      </main>
    </div>
  );
}
