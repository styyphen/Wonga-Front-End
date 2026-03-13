import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { useAuth } from "./providers/AuthProvider";

function HomeRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? "/me" : "/login"} replace />;
}

function SessionPage() {
  const { session, logout } = useAuth();

  if (!session) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="card">
      <div className="card-header">
        <p className="section-label">Session</p>
        <h2>Signed in</h2>
        <p>Your access token expires at {new Date(session.expiresUtc).toLocaleString()}.</p>
      </div>
      <button className="ghost-button" type="button" onClick={logout}>
        Log out
      </button>
    </section>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <div className="app-backdrop" aria-hidden="true" />
      <header className="site-header">
        <div>
          <p className="eyebrow">Wonga Platform</p>
          <h1>Workspace</h1>
        </div>
        <nav className="site-nav">
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/login">Login</NavLink>
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/me" element={<SessionPage />} />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </main>
    </div>
  );
}
