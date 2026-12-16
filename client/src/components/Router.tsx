import { BrowserRouter, Routes, Route } from "react-router";
import { Sidebar } from "./";
import { Projects } from "../pages/";

export default function Router() {
  return (
    <div>
      <Sidebar />
      <BrowserRouter>
        <Routes>
          <Route path="/projects" element={<Projects />} index />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
