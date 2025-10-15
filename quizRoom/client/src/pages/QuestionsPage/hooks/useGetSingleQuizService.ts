import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import apiService from "../../../services/axios.config";
export interface IGetSingleQuizServiceSchema {
  _id: string;
  title: string;
  description: string;
  createdBy: string;
  questions: [];
  createdAt: string;
}

export default function useGetSingleQuizService() {
  const { quizId } = useParams();

  const getSingleQuizService = useQuery({
    queryKey: ["quiz", quizId],
    queryFn: (): Promise<{ quiz: IGetSingleQuizServiceSchema }> => {
      return apiService.get(`/quiz/${quizId}`).then((res) => res.data);
    },
  });
  return { services: { getSingleQuizService } };
}
