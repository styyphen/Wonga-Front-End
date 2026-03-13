import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loginUser } from "../api";
import { ApiError, getErrorMessage } from "../../../shared/api/problem-details";
import { FormField } from "../../../shared/ui/FormField";
import { FormNotice } from "../../../shared/ui/FormNotice";
import { useAuth } from "../../../app/providers/AuthProvider";

type LoginFormState = {
  email: string;
  password: string;
};

type NavigationState = {
  message?: string;
};

const initialState: LoginFormState = {
  email: "",
  password: ""
};

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState<LoginFormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const state = location.state as NavigationState | null;

  function updateField(name: keyof LoginFormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const session = await loginUser(form);
      login(session);
      navigate("/me", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof ApiError
          ? getErrorMessage(error, "Authentication failed.")
          : "Authentication failed."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <p className="section-label">Login</p>
        <h2>Access your profile</h2>
        <p>Authenticate using your email and password</p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        {state?.message ? <FormNotice tone="success">{state.message}</FormNotice> : null}
        {errorMessage ? <FormNotice tone="danger">{errorMessage}</FormNotice> : null}

        <FormField
          autoComplete="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={(value) => updateField("email", value)}
        />
        <FormField
          autoComplete="current-password"
          label="Password"
          type="password"
          value={form.password}
          onChange={(value) => updateField("password", value)}
        />

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}
