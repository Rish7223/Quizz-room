import { Donut, Eye, SkipForward } from "lucide-react";
import { Button } from "../../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/Card";
import useHostGameRoom from "./hooks/useHostGameRoom";
import AttendeeAnsCard from "./components/AttendeeAnsCard";

function HostGameRoom() {
  const {
    routing: { navigate },
    states: { questionNo },
    function: { moveToNextQuestion, getResultClick },
    data: { roomDetails, currentQuestion, allQuestion },
    services: { getRoomService, getAllQuestionService, getAllAttendeeService },
  } = useHostGameRoom();

  const attendeeList = getAllAttendeeService?.data?.attendee || [];

  if (
    getRoomService?.isLoading ||
    getAllQuestionService?.isLoading ||
    getAllAttendeeService?.isLoading
  ) {
    return <></>;
  }
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <Button
            variant="outline"
            onClick={() => {
              navigate("/dashboard");
            }}
            className="mb-4"
          >
            ← Back to Dashboard
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">
            Live Quiz Session
          </h1>
          <p className="text-gray-600">{roomDetails?.quiz?.title}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">
            Question {questionNo} of {allQuestion?.length - 1}
          </p>
          <p className="text-lg font-semibold text-gray-900">
            Room Code: {roomDetails?.roomCode}
          </p>
        </div>
      </div>

      {/* Current Question Display - What participants see */}
      <Card className="mb-6 bg-blue-50 border-blue-200">
        <CardHeader className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="h-5 w-5 text-blue-600" />
            <CardTitle className="text-blue-900">
              Question {questionNo + 1}: {currentQuestion?.text}
            </CardTitle>
          </div>
          {questionNo < allQuestion?.length - 1 ? (
            <Button
              onClick={moveToNextQuestion}
              size="md"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <SkipForward className="h-4 w-4 mr-1" />
              Next Question
            </Button>
          ) : (
            <Button
              onClick={getResultClick}
              size="md"
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Donut className="h-4 w-4 mr-1" />
              Result
            </Button>
          )}
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQuestion?.options.map((option, index) => (
              <div
                key={index}
                className="p-2 bg-white rounded-lg border border-gray-200"
              >
                <span className="font-medium text-blue-600 mr-2">
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Participants List */}
      <Card>
        <CardHeader>
          <CardTitle>Live Participants</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {attendeeList?.map((attendee) => {
            const currentQuestionsResult = attendee.answers.find(
              (ans) => ans.question === currentQuestion._id
            );

            return (
              <AttendeeAnsCard
                key={attendee?._id}
                name={attendee.name}
                answer={
                  currentQuestion?.options[
                    Number(currentQuestionsResult?.answer)
                  ] || ""
                }
              />
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}

export default HostGameRoom;
