import { useQuery } from "@tanstack/react-query";
import apiService from "../services/axios.config";
import { IRoomResponseSchema } from "./useGetRoomDetails";

export interface IRoomAttendeeServiceSchema {
  _id: string;
  name: string;
  socketId: string;
  room: IRoomResponseSchema;
  answers: {
    question: string;
    answer: number;
    isCorrect: boolean;
    timeTaken: number;
    points: number;
  }[];
}

function useGetAllRoomAttendee({ roomId }: { roomId?: string }) {
  // SERVICE/s
  // Fetch get all attendee details using roomId
  const getAllAttendeeService = useQuery({
    queryKey: ["attendee", roomId],
    queryFn: (): Promise<{ attendee: IRoomAttendeeServiceSchema[] }> => {
      return apiService
        .get(`/attendee?room-id=${roomId}`)
        .then((res) => res.data);
    },
    enabled: roomId ? true : false,
  });
  return { services: { getAllAttendeeService } };
}

// Fetch single attendee details using id
function useGetSingleAttendee({ attendeeId }: { attendeeId?: string }) {
  const getSingleAttendeeService = useQuery({
    queryKey: ["attendee", attendeeId],
    queryFn: (): Promise<{ attendee: IRoomAttendeeServiceSchema }> => {
      return apiService.get(`/attendee/${attendeeId}`).then((res) => res.data);
    },
    enabled: attendeeId ? true : false,
  });

  return { services: { getSingleAttendeeService } };
}

export { useGetAllRoomAttendee, useGetSingleAttendee };
