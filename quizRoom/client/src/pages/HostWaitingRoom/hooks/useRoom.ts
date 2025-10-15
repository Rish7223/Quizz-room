import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import useGetRoomDetails from "../../../hooks/useGetRoomDetails";
import apiService from "../../../services/axios.config";
import { useSocketStore } from "../../../store/socket.store";

function useRoom() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { socket } = useSocketStore();

  const {
    services: { getRoomService },
  } = useGetRoomDetails({ roomId });

  const roomDetails = getRoomService?.data?.room;

  // MUTATION/s
  const updatedRoomMutation = useMutation({
    mutationFn: (data: Record<string, unknown>) => {
      return apiService.patch(`/room/${roomId}`, data).then((res) => res.data);
    },
  });

  // FUNCTION/s
  const updateRoom = (data: Record<string, unknown>) => {
    updatedRoomMutation.mutateAsync(data).then(() => {
      socket?.emit("host-start-game", { roomId: roomId });
      navigate(`/play/${roomId}`);
    });
  };

  return {
    services: { getRoomService },
    routing: { roomId },
    data: { roomDetails },
    functions: { updateRoom },
    mutations: { updatedRoomMutation },
  };
}

export default useRoom;
