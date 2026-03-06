

interface FilterButtonProps {
  title: string
  catTotal: number
  handleClick: () => void
}


export default function AIJobFilter({ title, catTotal, handleClick }: FilterButtonProps) {

  return (
    <button  
      className=" text-text-secondary border border-border px-4 py-2 rounded-4xl cursor-pointer hover:bg-accent-soft hover:text-accent hover:border-accent transition-all duration-300"
      onClick={handleClick}
      >
      <h1>{title} {(catTotal)}</h1>
    </button>
  );
}
