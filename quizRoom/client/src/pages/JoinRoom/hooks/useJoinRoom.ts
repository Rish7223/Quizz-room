import { useEffect, useState } from "react";
import { useSocketStore } from "../../../store/socket.store";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import apiService from "../../../services/axios.config";
import { IRoomAttendeeServiceSchema } from "../../../hooks/useGetAttendee";

interface IRoomCreationSubmitSchema {
  roomCode: string;
  playerName: string;
  socketId?: string;
}

export default function useJoinRoom() {
  const [attendeeData, setAttendeeData] =
    useState<IRoomAttendeeServiceSchema | null>(null);
  const [waitingStarted, setWaiting] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [playerName, setPlayerName] = useState("");
  const { socket } = useSocketStore();
  const navigate = useNavigate();

  //EFFECT/s
  useEffect(() => {
    if (socket && attendeeData) {
      socket.on("game-started", () => {
        navigate(`/game/${attendeeData?._id}`);
      });
    }
  }, [socket, navigate, attendeeData]);

  // MUTATION/s
  const createAttendeeMutation = useMutation({
    mutationFn: (data: IRoomCreationSubmitSchema) => {
      return apiService.post("/attendee", data).then((res) => res.data);
    },
  });

  // FUNCTION/s
  const handleJoin = (): void => {
    if (socket && socket.connected) {
      createAttendeeMutation
        .mutateAsync({ roomCode, playerName, socketId: socket.id })
        .then((res) => {
          const { attendee }: { attendee: IRoomAttendeeServiceSchema } = res;
          setAttendeeData(attendee);
          setWaiting(true);
          socket.emit("join-room", { roomDetails: attendee.room });
        });
    }
  };
  return {
    functions: { handleJoin },
    states: {
      waitingStarted,
      roomCode,
      playerName,
      setWaiting,
      setRoomCode,
      setPlayerName,
    },
    mutations: { createAttendeeMutation },
  };
}
