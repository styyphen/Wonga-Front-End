import type { CurrentUserResponse } from "../api";

type ProfileCardProps = {
  profile: CurrentUserResponse;
  expiresUtc: string;
};

export function ProfileCard({ profile, expiresUtc }: ProfileCardProps) {
  const expiryDate = new Date(expiresUtc);

  return (
    <section className="card profile-card">
      <div className="card-header">
        <p className="section-label">Profile</p>
        <h2>
          {profile.firstName} {profile.lastName}
        </h2>
        <p>Your profile is being served through the gateway-backed microservice flow.</p>
      </div>

      <dl className="profile-grid">
        <div>
          <dt>Email</dt>
          <dd>{profile.email}</dd>
        </div>
        <div>
          <dt>Token expires</dt>
          <dd>{expiryDate.toLocaleString()}</dd>
        </div>
      </dl>
    </section>
  );
}
