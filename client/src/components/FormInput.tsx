interface props {
  titile: String;
  placeholder: String;
  type: String;
}
export default function FormInput({ title, placeholder, type }: props) {
  return (
    <div className="flex flex-col mb-md">
      <label className="text-ink-muted mb-sm"> {title} </label>
      <input
        className="font-mono text-ink w-full bg-canvas outline-none px-md py-sm rounded-md border-1 border-hairline focus:border-accent-hover duration-75"
        placeholder={placeholder}
        type={type}
      />
    </div>
  );
}
