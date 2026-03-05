"use client"

import { useState } from "react";


interface FilterButtonProps {
  title: string;
  catTotal: number
}


export default function AIJobFilter() {
  const [category, setCategory] = useState()
    
  return (
    <div className="flex gap-2">
        <FilterButton title="All" catTotal={2}/> 
    </div>
  );
}

export function FilterButton({ title, catTotal }: FilterButtonProps) {
  return (
    <button  className=" text-text-secondary border border-border px-4 py-2 rounded-4xl cursor-pointer hover:bg-accent-soft hover:text-accent hover:border-accent transition-all duration-300">
      <h1>{title} {(catTotal)}</h1>
    </button>
  );
}