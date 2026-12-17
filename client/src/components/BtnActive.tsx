interface props {
  children: string;
  onClick?: () => void;
}

export default function BtnActive({ onClick, children }: props) {
  return (
    <button
      onClick={onClick}
      className="bg-accent hover:bg-accent-hover text-on-accent w-full px-lg py-sm rounded-md duration-75"
    >
      {children}
    </button>
  );
}
