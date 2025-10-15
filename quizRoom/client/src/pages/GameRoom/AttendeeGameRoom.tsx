import { Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/Card";
import useAttendeeGameRoom from "./hooks/useAttendeeGameRoom";
import { Button } from "../../components/ui/Button";

function AttendeeGameRoom() {
  const {
    states: { question, selectedOption, setSelectedOption },
    mutations: { submitAnsMutation },
    functions: { handleSubmitAnswer },
    services: { getSingleAttendeeService },
  } = useAttendeeGameRoom();
  const attendeeDetails = getSingleAttendeeService?.data?.attendee;

  if (getSingleAttendeeService?.isLoading) {
    return <></>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Live Quiz Session
          </h1>
          <p className="text-gray-600">{question?.quiz?.title}</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-semibold text-gray-900">
            Room Code: {attendeeDetails?.room?.roomCode}
          </p>
        </div>
      </div>

      {/* Current Question Display - What participants see */}
      {question && (
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardHeader className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-blue-900">{question?.text}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {question?.options?.map((option, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    setSelectedOption(index);
                  }}
                  data-correct={index === selectedOption}
                  className="p-2 bg-white rounded-lg border border-gray-200 data-[correct=true]:bg-blue-200 data-[correct=true]:text-blue-600"
                >
                  <span className="font-medium mr-2">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>
            <Button
              isLoading={submitAnsMutation?.isPending}
              className="w-full"
              disabled={selectedOption === null}
              onClick={handleSubmitAnswer}
            >
              Submit
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default AttendeeGameRoom;
