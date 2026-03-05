import AiJobCard from "@/components/AiJobCard";
import AiJobFilter from "@/components/AiJobFilter";


export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-mono text-text-primary">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16  sm:items-start">
        
        
        <AiJobCard/>
        <AiJobFilter/>
      </main>
    </div>
  );
}
