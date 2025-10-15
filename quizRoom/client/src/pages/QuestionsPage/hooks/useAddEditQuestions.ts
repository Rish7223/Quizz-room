import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import apiService from "../../../services/axios.config";
import { useParams } from "react-router-dom";
import queryClientGlobal from "../../../services/tanstackQuery.config";

export interface IAddQuestionSubmitSchema {
  text: string;
  options: string[];
  correctOption: number | null;
  pointes: number;
  quiz: string;
}

function useAddEditQuestions() {
  const [questionText, setQuestionText] = useState("");
  const [questionError, setQuestionError] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctOption, setCorrectOption] = useState<number | null>(null);
  const { quizId } = useParams();

  const addQuestionMutation = useMutation({
    mutationFn: (data: IAddQuestionSubmitSchema) => {
      return apiService.post("/question", data).then((res) => res.data);
    },
  });

  //FUNCTION/s
  // handle add another option
  const handleAddOption = () => {
    setOptions([...options, ""]);
  };

  const handleRemoveOption = (index: number) => {
    const tempOptions = [...options];
    console.log(tempOptions);
    const updatedArray = tempOptions.splice(index, 1);
    console.log(updatedArray);
    setOptions(updatedArray);
  };

  // Handle option changes
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  // handle question add
  const handleAddQuestion = () => {
    if (!correctOption) {
      setQuestionError("Select a correct option!!!");
      return;
    }

    if (!quizId) return;
    const object: IAddQuestionSubmitSchema = {
      text: questionText,
      options,
      correctOption,
      pointes: 20,
      quiz: quizId,
    };
    addQuestionMutation.mutateAsync(object).then(() => {
      queryClientGlobal.invalidateQueries({
        queryKey: ["questions", quizId],
      });
      setQuestionText("");
      setOptions(["", "", "", ""]);
      setCorrectOption(null);
      setQuestionError("");
    });
  };

  return {
    states: {
      questionText,
      setQuestionText,
      questionError,
      setQuestionError,
      options,
      correctOption,
      setCorrectOption,
    },
    mutations: { addQuestionMutation },
    functions: {
      handleOptionChange,
      handleAddQuestion,
      handleAddOption,
      handleRemoveOption,
    },
  };
}

export default useAddEditQuestions;
