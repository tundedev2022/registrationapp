import { API } from "./api";

export const fetchCurrentUser = async () => {
  const { data } = await API.get("/auth/me");
  return data;
};
