import { ReactNode } from "react";
export default function BtnActive({ children }: { children: ReactNode }) {
  return (
    <button className="bg-accent hover:bg-accent-hover text-on-accent w-full px-lg py-sm rounded-md duration-75">
      {children}
    </button>
  );
}
