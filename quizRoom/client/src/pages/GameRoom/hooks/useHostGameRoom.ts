import { useEffect, useState } from "react";
import useGetAllQuizQuestions from "../../../hooks/useGetAllQuizQuestions";
import { useNavigate, useParams } from "react-router-dom";
import useGetRoomDetails from "../../../hooks/useGetRoomDetails";
import { useGetAllRoomAttendee } from "../../../hooks/useGetAttendee";
import { useSocketStore } from "../../../store/socket.store";

export default function useHostGameRoom() {
  const navigate = useNavigate();
  const [questionNo, setQuestionNo] = useState(0);
  const { roomId } = useParams();
  const { socket } = useSocketStore();
  const {
    services: { getRoomService },
  } = useGetRoomDetails({ roomId });
  const roomDetails = getRoomService?.data?.room;
  const {
    services: { getAllQuestionService },
  } = useGetAllQuizQuestions({ quizId: roomDetails?.quiz?._id });

  const {
    services: { getAllAttendeeService },
  } = useGetAllRoomAttendee({ roomId });
  // VARIABLE/s
  const allQuestion = getAllQuestionService?.data?.questions || [];
  const currentQuestion = allQuestion?.[questionNo];

  //EFFECT/s
  useEffect(() => {
    if (socket && !getAllQuestionService?.isLoading) {
      socket.emit("change-question", {
        questionId: allQuestion[questionNo]._id,
        roomCode: roomDetails?.roomCode,
      });

      socket.on("answers-refreshed", () => {
        if (getAllAttendeeService.isLoading) return;
        getAllAttendeeService.refetch();
      });
    }
  }, [socket, getAllQuestionService, questionNo, roomDetails?.roomCode]);

  //FUNCTION/s
  const moveToNextQuestion = () => {
    if (!socket || questionNo > allQuestion.length) return;
    const currentQuestion = questionNo + 1;
    socket.emit("change-question", {
      questionId: allQuestion?.[currentQuestion]._id,
      roomCode: roomDetails?.roomCode,
    });
    setQuestionNo(currentQuestion);
  };

  const getResultClick = () => {
    navigate(`/result/${roomId}`);
  };

  return {
    routing: { navigate },
    states: { questionNo, setQuestionNo },
    function: { moveToNextQuestion, getResultClick },
    data: { roomDetails, allQuestion, currentQuestion },
    services: { getRoomService, getAllQuestionService, getAllAttendeeService },
  };
}
