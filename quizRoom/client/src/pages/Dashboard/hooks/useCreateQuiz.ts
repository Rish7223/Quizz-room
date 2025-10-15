import { useMutation } from "@tanstack/react-query";
import apiService from "../../../services/axios.config";
import { useState } from "react";
import queryClientGlobal from "../../../services/tanstackQuery.config";

interface IQuizSubmitSchema {
  title: string;
  description: string;
}

export default function useCreateQuiz({
  closeModal,
}: {
  closeModal?: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // MUTATION's
  const createQuizMutation = useMutation({
    mutationFn: (data: IQuizSubmitSchema) => {
      return apiService.post("/quiz", data).then((res) => {
        return res.data;
      });
    },
  });

  //  FUNCTION/s
  const quizSubmitHandler = () => {
    createQuizMutation.mutateAsync({ title, description }).then(() => {
      queryClientGlobal.invalidateQueries({
        queryKey: ["quizzes"],
      });
      closeModal?.();
    });
  };
  return {
    states: { title, setTitle, description, setDescription },
    mutations: { createQuizMutation },
    functions: { quizSubmitHandler },
  };
}
