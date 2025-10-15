import { useNavigate, useParams } from "react-router-dom";
import { useGetAllRoomAttendee } from "../../../hooks/useGetAttendee";

export default function useRoomResult() {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const {
    services: { getAllAttendeeService },
  } = useGetAllRoomAttendee({ roomId });

  return {
    routing: { navigate },
    services: { getAllAttendeeService },
  };
}
