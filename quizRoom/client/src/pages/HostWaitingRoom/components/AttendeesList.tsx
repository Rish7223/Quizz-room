import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";

import AttendeeCard, {
  IAttendeeSchema,
} from "../../../components/AttendeeCard";

export default function AttendeesList({
  attendeeList,
}: {
  attendeeList: IAttendeeSchema[];
}) {
  return (
    <Card className="ring-1 ring-gray-200 shadow-none">
      <CardHeader className="bg-gray-100">
        <CardTitle>Participants ({attendeeList.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          {attendeeList.map((attendee) => {
            return <AttendeeCard key={attendee.socketId} attendee={attendee} />;
          })}
        </div>
      </CardContent>
    </Card>
  );
}
