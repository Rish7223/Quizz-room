import { useQuery } from "@tanstack/react-query";
import { IQuestionServiceSchema } from "../pages/QuestionsPage/hooks/useGetAllQuestions";
import apiService from "../services/axios.config";

function useGetAllQuizQuestions({ quizId }: { quizId?: string }) {
  // SERVICE/s
  const getAllQuestionService = useQuery({
    queryKey: ["questions", quizId],
    queryFn: (): Promise<{ questions: IQuestionServiceSchema[] }> => {
      return apiService
        .get(`/question?quiz-id=${quizId}`)
        .then((res) => res.data);
    },
    enabled: quizId ? true : false,
  });
  return { services: { getAllQuestionService } };
}

export default useGetAllQuizQuestions;
