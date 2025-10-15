import { Button } from "../../components/ui/Button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/Card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/Table";
import useRoomResult from "./hooks/useRoomResult";

const QuizResults = () => {
  const {
    routing: { navigate },
    services: { getAllAttendeeService },
  } = useRoomResult();

  const allAttendee = getAllAttendeeService?.data?.attendee || [];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={() => {
            navigate("/dashboard");
          }}
          className="mb-4"
        >
          ← Back to Dashboard
        </Button>
      </div>

      {/* Detailed Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Results</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Participant</TableHead>

                <TableHead className="text-center">Correct Answers</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allAttendee.map((result, index) => {
                const totalQuestion = result?.answers?.length;
                const totalCorrectAns = result?.answers?.reduce((acc, curr) => {
                  if (curr.isCorrect) {
                    acc += 1;
                  }
                  return acc;
                }, 0);
                return (
                  <TableRow key={result._id}>
                    <TableCell>
                      <div className="flex items-center gap-2">{index}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium">
                          {result.name[0]}
                        </div>
                        <span className="font-medium">{result.name}</span>
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      <span className="font-medium">
                        {totalCorrectAns + "/" + totalQuestion}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default QuizResults;
