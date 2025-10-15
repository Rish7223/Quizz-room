import { Trash2 } from "lucide-react";
import { IQuestionServiceSchema } from "../pages/QuestionsPage/hooks/useGetAllQuestions";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

export default function QuestionCard({
  question,
  deleteQuestion,
}: {
  question: IQuestionServiceSchema;
  deleteQuestion: () => void;
}) {
  return (
    <Card className=" bg-blue-50 border-blue-200">
      <CardHeader className="flex items-center justify-between gap-2">
        <CardTitle className="text-blue-900">{question?.text}</CardTitle>
        <button
          onClick={deleteQuestion}
          className="ring-1 ring-gray-200 h-8 w-8 flex items-center justify-center bg-white rounded-lg"
        >
          <Trash2 className="text-red-500 size-4 " />
        </button>
      </CardHeader>
      <CardContent padded={false} className="px-4 py-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {question.options.map((option, index) => (
            <div
              key={index}
              data-correct={index === question.correctOption}
              className="px-3 py-1 bg-white data-[correct=true]:bg-green-100 data-[correct=true]:text-green-800 rounded-lg border border-gray-200"
            >
              <span className="font-medium  mr-2">
                {String.fromCharCode(65 + index)}.
              </span>
              {option}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
