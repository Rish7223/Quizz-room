import { useQuery } from "@tanstack/react-query";
import { IQuizzesServiceResponseSchema } from "../pages/Dashboard/hooks/useAllQuizService";
import apiService from "../services/axios.config";
import { IAuthUserServiceResponseSchema } from "./useAuthUser";

export interface IRoomResponseSchema {
  _id: string;
  host: IAuthUserServiceResponseSchema;
  quiz: IQuizzesServiceResponseSchema;
  roomCode: string;
  status: "waiting" | "started" | "ended";
  currentQuestionIndex: number;
  attendees: [];
  createdAt: string;
}

export default function useGetRoomDetails({ roomId }: { roomId?: string }) {
  const getRoomService = useQuery({
    queryKey: ["room", roomId],
    queryFn: (): Promise<{ room: IRoomResponseSchema }> => {
      return apiService.get(`/room/${roomId}`).then((res) => {
        return res.data;
      });
    },
    enabled: roomId ? true : false,
  });
  return { services: { getRoomService } };
}
