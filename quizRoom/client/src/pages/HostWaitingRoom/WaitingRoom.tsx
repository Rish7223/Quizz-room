import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Badge from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { useSocketStore } from "../../store/socket.store";
import { IAttendeeSchema } from "../../components/AttendeeCard";
import AttendeesList from "./components/AttendeesList";
import RoomCodeCard from "./components/RoomCodeCard";
import useRoom from "./hooks/useRoom";

const HostWaitingRoom = () => {
  const navigate = useNavigate();
  const { socket } = useSocketStore();
  const [attendeesList, setAttendeeList] = useState<IAttendeeSchema[]>([]);
  const {
    data: { roomDetails },
    services: { getRoomService },
  } = useRoom();

  useEffect(() => {
    if (!socket || socket.disconnected || getRoomService?.isLoading) {
      return () => {};
    }
    socket.emit("host-join-room", { roomCode: roomDetails?.roomCode });
    socket?.on("attendee-list", (attendee: IAttendeeSchema[]) => {
      setAttendeeList(attendee);
    });

    return () => {
      socket?.off("attendee-list");
    };
  }, [roomDetails, socket, getRoomService?.isLoading]);

  if (!roomDetails || getRoomService?.isLoading) {
    return <></>;
  }

  return (
    <div className="w-full h-screen flex items-start gap-10 p-6 ">
      <div className="flex-1">
        <div className="flex flex-col items-start  justify-between mb-6">
          <Button
            variant="outline"
            onClick={() => {
              navigate(-1);
            }}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <section className="flex items-center justify-between w-full">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Waiting Room</h1>
              <p className="text-gray-600">{roomDetails?.quiz?.title}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Room Status</p>
              <Badge className="bg-yellow-100 text-yellow-700">
                Waiting for participants
              </Badge>
            </div>
          </section>
        </div>
        <AttendeesList attendeeList={attendeesList} />
      </div>
      <RoomCodeCard />
    </div>
  );
};

export default HostWaitingRoom;
