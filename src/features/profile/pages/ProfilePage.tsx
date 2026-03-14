import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../app/providers/AuthProvider";
import { ApiError, getErrorMessage } from "../../../shared/api/problem-details";
import { FormNotice } from "../../../shared/ui/FormNotice";
import { getCurrentUser, type CurrentUserResponse } from "../api";
import { ProfileCard } from "../components/ProfileCard";

export function ProfilePage() {
  const navigate = useNavigate();
  const { session, logout } = useAuth();
  const accessToken = session?.accessToken;
  const [profile, setProfile] = useState<CurrentUserResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!accessToken) {
      navigate("/login", { replace: true });
      return;
    }

    const token = accessToken;
    let isMounted = true;

    async function loadProfile() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await getCurrentUser(token);
        if (!isMounted) {
          return;
        }

        setProfile(response);
      } catch (error) {
        if (!isMounted) {
          return;
        }

        if (error instanceof ApiError && error.status === 401) {
          logout();
          navigate("/login", {
            replace: true,
            state: {
              message: "Your session has expired. Sign in again."
            }
          });
          return;
        }

        setErrorMessage(getErrorMessage(error, "Unable to load your profile."));
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadProfile();

    return () => {
      isMounted = false;
    };
  }, [accessToken, logout, navigate]);

  if (!session?.accessToken) {
    return null;
  }

  if (isLoading) {
    return (
      <section className="card">
        <div className="card-header">
          <p className="section-label">Profile</p>
          <h2>Loading your profile</h2>
          <p>Fetching `/users/me` with the current bearer token.</p>
        </div>
      </section>
    );
  }

  return (
    <div className="stack">
      {errorMessage ? <FormNotice tone="danger">{errorMessage}</FormNotice> : null}
      {profile ? <ProfileCard profile={profile} expiresUtc={session.expiresUtc} /> : null}
    </div>
  );
}
