import { API } from "./api";

export const fetchCurrentUser = async () => {
  const { data } = await API.get("/auth");
  return data;
};
