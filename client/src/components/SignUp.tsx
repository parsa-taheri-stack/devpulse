import { FormInput, BtnActive } from "./";
export default function SignUp() {
  return (
    <div>
      <div>
        <div>
          <h3 className="text-display-sm font-display font-semibold mb-sm">
            Sign up to DevPulse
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
          <div className="mt-xl">
            <BtnActive>Login </BtnActive>
          </div>
        </form>
      </div>
    </div>
  );
}
