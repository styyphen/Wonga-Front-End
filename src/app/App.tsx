import type { ReactNode } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { ProfilePage } from "../features/profile/pages/ProfilePage";
import { useAuth } from "./providers/AuthProvider";

function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function HomeRedirect() {
  const { isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? "/me" : "/login"} replace />;
}

export default function App() {
  const { isAuthenticated, logout } = useAuth();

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
          <NavLink to="/me">My Profile</NavLink>
          {isAuthenticated ? (
            <button className="ghost-button" type="button" onClick={logout}>
              Log out
            </button>
          ) : null}
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/me"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </main>
    </div>
  );
}
