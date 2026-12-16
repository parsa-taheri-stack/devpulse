import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Counter from "./components/Counter";

export default function App() {
  return (
    <div className="mx-auto my-gutter-lg w-fit px-10 py-gutter-sm text-heading font-mono  rounded-xl">
      <Counter />
    </div>
  );
}
