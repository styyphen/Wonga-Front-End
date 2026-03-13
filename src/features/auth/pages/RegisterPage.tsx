import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api";
import { getErrorMessage } from "../../../shared/api/problem-details";
import { FormField } from "../../../shared/ui/FormField";
import { FormNotice } from "../../../shared/ui/FormNotice";

type RegisterFormState = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

const initialState: RegisterFormState = {
  firstName: "",
  lastName: "",
  email: "",
  password: ""
};

export function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterFormState>(initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function updateField(name: keyof RegisterFormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await registerUser(form);
      navigate("/login", {
        replace: true,
        state: {
          message: "Account created. Sign in with your new credentials."
        }
      });
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Registration failed."));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card">
      <div className="card-header">
        <p className="section-label">Register</p>
        <h2>Create your Wonga account</h2>
        <p>Use the gateway API to provision identity and profile records together.</p>
      </div>

      <form className="form-grid" onSubmit={handleSubmit}>
        <FormField
          autoComplete="given-name"
          label="First name"
          value={form.firstName}
          onChange={(value) => updateField("firstName", value)}
        />
        <FormField
          autoComplete="family-name"
          label="Last name"
          value={form.lastName}
          onChange={(value) => updateField("lastName", value)}
        />
        <FormField
          autoComplete="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={(value) => updateField("email", value)}
        />
        <FormField
          autoComplete="new-password"
          label="Password"
          type="password"
          value={form.password}
          onChange={(value) => updateField("password", value)}
        />

        {errorMessage ? <FormNotice tone="danger">{errorMessage}</FormNotice> : null}

        <button className="primary-button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
    </section>
  );
}
