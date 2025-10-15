import { useMutation } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import useGetAllQuizQuestions from "../../../hooks/useGetAllQuizQuestions";
import apiService from "../../../services/axios.config";
import { IQuizzesServiceResponseSchema } from "../../Dashboard/hooks/useAllQuizService";

export interface IQuestionServiceSchema {
  _id: string;
  text: string;
  options: string[];
  correctOption: number | null;
  pointes: number;
  quiz: IQuizzesServiceResponseSchema;
}

function useGetAllQuestions() {
  const { quizId } = useParams();

  const {
    services: { getAllQuestionService },
  } = useGetAllQuizQuestions({ quizId });

  //   MUTATION/s
  const deleteQuestionMutation = useMutation({
    mutationFn: (id: string) => {
      return apiService.delete(`/question/${id}`).then((res) => res.data);
    },
    onSuccess: () => {
      getAllQuestionService.refetch();
    },
  });

  //FUNCTION/s
  const handelDeleteQuestion = (questionId: string) => {
    deleteQuestionMutation.mutate(questionId);
  };
  return {
    services: { getAllQuestionService },
    mutations: { deleteQuestionMutation },
    functions: { handelDeleteQuestion },
  };
}

export default useGetAllQuestions;
