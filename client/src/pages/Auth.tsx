import { SignUp, Login } from "../components/";
import { useState } from "react";

export default function Auth() {
  const [formType, setFormType] = useState<string>("login");

  const handleFormType = () => {
    return formType == "login" ? setFormType("signup") : setFormType("login");
  };

  return (
    <div className=" items-center bg-panel px-2xl py-2xl w-fit mx-auto my-10 rounded-md border border-hairline max-w-[90vw] ">
      <div>{formType == "login" ? <Login /> : <SignUp />}</div>
      {formType == "login" ? (
        <p className="mt-xl">
          dont have an Account ?{" "}
          <button
            className="text-accent-hover underline cursor-pointer outline-none"
            onClick={handleFormType}
          >
            {" "}
            sign up{" "}
          </button>
        </p>
      ) : (
        <p className="mt-xl">
          back to{" "}
          <button
            className="text-accent-hover underline cursor-pointer outline-none"
            onClick={handleFormType}
          >
            login
          </button>{" "}
          page
        </p>
      )}
    </div>
  );
}
