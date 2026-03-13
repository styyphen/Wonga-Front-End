import { requestJson } from "../../shared/api/http-client";

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type RegisterResponse = {
  userId: string;
  email: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  expiresUtc: string;
};

export function registerUser(payload: RegisterRequest) {
  return requestJson<RegisterResponse>("/identity/register", {
    method: "POST",
    body: payload
  });
}

export function loginUser(payload: LoginRequest) {
  return requestJson<LoginResponse>("/identity/login", {
    method: "POST",
    body: payload
  });
}
