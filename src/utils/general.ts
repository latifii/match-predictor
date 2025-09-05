import { removeToken } from "./token";

export const handle401Error = (): void => {
  if (typeof window !== "undefined") {
    removeToken();
    window.location.href = "/login";
  }
};
