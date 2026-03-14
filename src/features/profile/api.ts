import { requestJson } from "../../shared/api/http-client";

export type CurrentUserResponse = {
  firstName: string;
  lastName: string;
  email: string;
};

export function getCurrentUser(accessToken: string) {
  return requestJson<CurrentUserResponse>("/users/me", {
    method: "GET",
    accessToken
  });
}
