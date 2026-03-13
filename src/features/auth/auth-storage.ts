export type AuthSession = {
  accessToken: string;
  expiresUtc: string;
};

const storageKey = "wonga.auth.session";

export function loadAuthSession(): AuthSession | null {
  const raw = sessionStorage.getItem(storageKey);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<AuthSession>;
    if (!parsed.accessToken || !parsed.expiresUtc) {
      return null;
    }

    return {
      accessToken: parsed.accessToken,
      expiresUtc: parsed.expiresUtc
    };
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession) {
  sessionStorage.setItem(storageKey, JSON.stringify(session));
}

export function clearAuthSession() {
  sessionStorage.removeItem(storageKey);
}
