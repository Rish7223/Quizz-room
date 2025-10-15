import { Clock, Play, Users } from "lucide-react";
import { Card, CardContent } from "../../../components/ui/Card";
import { IAttendeeSchema } from "./AttendeeCard";

function RoomStatsRow({ attendeeList }: { attendeeList: IAttendeeSchema[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="bg-indigo-100">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" />
            <div>
              <p className="text-2xl font-bold">{attendeeList?.length}</p>
              <p className="text-sm text-indigo-500">Joined</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-green-100">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-green-500" />
            <div>
              <p className="text-2xl font-bold">{0}</p>
              <p className="text-sm text-green-500">Ready</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-orange-100">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Play className="h-5 w-5 text-orange-500" />
            <div>
              <p className="text-2xl font-bold">Ready</p>
              <p className="text-sm text-orange-500">Start Timer</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default RoomStatsRow;
