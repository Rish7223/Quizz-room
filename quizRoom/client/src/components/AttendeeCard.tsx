import Badge from "./ui/Badge";

export interface IAttendeeSchema {
  socketId: string;
  name: string;
  roomId: string;
}

function AttendeeCard({ attendee }: { attendee: IAttendeeSchema }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium">
          {attendee.name?.[0]}
        </div>
        <div>
          <p className="font-medium text-gray-900">{attendee.name}</p>
        </div>
      </div>

      <Badge className="bg-yellow-100 text-yellow-700">Waiting</Badge>
    </div>
  );
}

export default AttendeeCard;
