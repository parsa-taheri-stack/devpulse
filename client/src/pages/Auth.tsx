import { SignUp, Login } from "../components/";
import { useEffect, useState } from "react";

export default function Auth() {
  const [formType, setFormType] = useState<String>("login");

  const handleFormType = () => {
    formType == "login" ? setFormType("signup") : setFormType("login");
  };
  return (
    <div className=" bg-panel px-2xl py-2xl w-fit mx-auto my-10 rounded-md border-1 border-hairline max-w-[90vw] ">
      <div>{formType == "login" ? <Login /> : <SignUp />}</div>
    </div>
  );
}
