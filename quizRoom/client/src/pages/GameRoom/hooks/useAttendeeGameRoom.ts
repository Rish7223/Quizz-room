import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useGetSingleAttendee } from "../../../hooks/useGetAttendee";
import apiService from "../../../services/axios.config";
import { useSocketStore } from "../../../store/socket.store";
import { IQuestionServiceSchema } from "../../QuestionsPage/hooks/useGetAllQuestions";

function useAttendeeGameRoom() {
  const { attendeeId } = useParams();
  const [question, setQuestion] = useState<IQuestionServiceSchema | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const { socket } = useSocketStore();
  const {
    services: { getSingleAttendeeService },
  } = useGetSingleAttendee({ attendeeId });
  const attendeeDetails = getSingleAttendeeService?.data?.attendee;

  //MUTATION
  const submitAnsMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => {
      return apiService
        .patch(`/attendee/${attendeeDetails?._id}`, data)
        .then((res) => res.data);
    },
  });

  // EFFECT/s
  useEffect(() => {
    if (socket) {
      socket.on("question-change", (data) => {
        setQuestion(data.questionDetails);
        setSelectedOption(null);
      });
    }
  }, [socket]);

  // FUNCTION/s
  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    submitAnsMutation
      .mutateAsync({
        questionId: question?._id,
        answerOption: selectedOption,
        points: 20,
      })
      .then(() => {
        socket?.emit("refresh-answers", {
          roomCode: attendeeDetails?.room?.roomCode,
        });
      });
  };

  return {
    states: { question, selectedOption, setSelectedOption },
    functions: { handleSubmitAnswer },
    mutations: { submitAnsMutation },
    services: { getSingleAttendeeService },
  };
}

export default useAttendeeGameRoom;
