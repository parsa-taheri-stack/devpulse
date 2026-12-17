import { Router } from "./components/";
import { Auth } from "./pages/";

export default function App() {
  const isLogin: boolean = false;
  return <div> {isLogin ? <Router /> : <Auth />} </div>;
}
