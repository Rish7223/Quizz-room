import { useQuery } from "@tanstack/react-query";
import apiService from "../services/axios.config";

export interface IAuthUserServiceResponseSchema {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export default function useAuthUser() {
  const authUserService = useQuery({
    queryKey: ["authUser"],
    queryFn: (): Promise<{ user: IAuthUserServiceResponseSchema }> => {
      return apiService.get("/user").then((response) => {
        return response.data;
      });
    },
  });

  return { services: { authUserService } };
}
