import { useQuery } from "@tanstack/react-query";
import apiService from "../../../services/axios.config";
import { IAuthUserServiceResponseSchema } from "../../../hooks/useAuthUser";

export interface IQuizzesServiceResponseSchema {
  _id: string;
  title: string;
  description: string;
  questionCount: number;
  createdAt: string;
  __v: 0;
  createdBy: IAuthUserServiceResponseSchema;
}

function useAllQuizService() {
  const quizService = useQuery({
    queryKey: ["quizzes"],
    queryFn: (): Promise<{ quizzes: IQuizzesServiceResponseSchema[] }> => {
      return apiService.get("/quiz").then((res) => res.data);
    },
  });
  return { services: { quizService } };
}

export default useAllQuizService;
