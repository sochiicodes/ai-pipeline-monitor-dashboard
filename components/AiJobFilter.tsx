interface FilterButtonProps {
  title: string;

}


export default function AIJobFilter() {
    
  return (
    <div className="flex gap-2">
        <FilterButton title="All" /> 
        <FilterButton title="ChatGPT" /> 
        <FilterButton title="Claude" /> 
        <FilterButton title="Gemini" />
    </div>
  );
}

export function FilterButton({ title}: FilterButtonProps) {
  return (
    <button  className=" text-text-secondary border border-border px-4 py-2 rounded-4xl cursor-pointer hover:bg-accent-soft hover:text-accent hover:border-accent transition-all duration-300">
      <h1>{title} (2)</h1>
    </button>
  );
}