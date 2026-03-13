import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { RegisterPage } from "../features/auth/pages/RegisterPage";

function HomeRedirect() {
  return <Navigate to="/register" replace />;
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
        </nav>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<HomeRedirect />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </main>
    </div>
  );
}
