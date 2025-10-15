import { useMutation } from "@tanstack/react-query";
import apiService from "../../../services/axios.config";
import { useNavigate } from "react-router-dom";
interface ICreateRoomSubmitSchema {
  quizId: string;
}

function useCreateRoom() {
  const navigate = useNavigate();
  const createRoomMutation = useMutation({
    mutationFn: (
      data: ICreateRoomSubmitSchema
    ): Promise<{ data: { room: { _id: string } } }> => {
      return apiService.post("/room", data);
    },
  });

  //FUNCTION/s
  const handlerCreateRoom = (quizId: string) => {
    createRoomMutation.mutateAsync({ quizId }).then((res) => {
      navigate(`/waiting/${res.data.room._id}`);
    });
  };
  return {
    mutations: { createRoomMutation },
    functions: { handlerCreateRoom },
  };
}

export default useCreateRoom;
