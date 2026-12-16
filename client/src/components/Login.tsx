import { FormInput, BtnActive } from "./";

export default function Login() {
  return (
    <div>
      <div>
        <h3 className="text-display-sm font-display font-semibold mb-sm">
          Sign in to DevPulse
        </h3>
        <p className="text-ink-muted mb-lg">
          ship tasks cleanly and keep client in sync without meeting{" "}
        </p>
      </div>
      <hr className="mb-lg" />
      <form>
        <FormInput
          title="username or email"
          placeholder="username@mail.com"
          type="email"
        />
        <FormInput
          title="password"
          placeholder="enter your password"
          type="password"
        />
        <div className="flex my-xl w-fit">
          <input type="checkbox" className="mx-sm" />
          <p className="font-extralight font-mono text-code text-ink-muted">
            {" "}
            login for 30 days{" "}
          </p>
        </div>
        <div className="mt-xl">
          <BtnActive>Login </BtnActive>
        </div>
      </form>
    </div>
  );
}
