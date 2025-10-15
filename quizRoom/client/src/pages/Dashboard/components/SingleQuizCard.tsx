import { Calendar, Edit, FileText, Play } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { IQuizzesServiceResponseSchema } from "../hooks/useAllQuizService";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Button } from "../../../components/ui/Button";
import useCreateRoom from "../hooks/useCreateRoom";

interface QuizCardProps {
  quiz: IQuizzesServiceResponseSchema;
  className?: string;
  style?: React.CSSProperties;
}

const SingleQuizCard = ({
  quiz,

  className,
  style,
}: QuizCardProps) => {
  const navigate = useNavigate();

  const {
    functions: { handlerCreateRoom },
    mutations: { createRoomMutation },
  } = useCreateRoom();
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Card
      className={`bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${className}`}
      style={style}
    >
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-900 mb-1">
          {quiz.title}
        </CardTitle>

        <p className="text-sm text-gray-600 line-clamp-2">{quiz.description}</p>
      </CardHeader>

      <CardContent className=" " padded={false}>
        <div className="space-y-3 p-4">
          <div className="flex items-center gap-1 text-gray-500">
            <FileText className="h-4 w-4" />
            <span>{quiz.questionCount} questions</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>Created {formatDate(quiz.createdAt)}</span>
          </div>
        </div>
        <div className="flex gap-2 px-4 py-2 ">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              navigate(`/questions/${quiz._id}`);
            }}
          >
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>

          <Button
            isLoading={createRoomMutation.isPending}
            disabled={quiz?.questionCount < 1}
            size="sm"
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            onClick={() => {
              handlerCreateRoom(quiz._id);
            }}
          >
            <Play className="h-4 w-4 mr-1" />
            Start Live
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SingleQuizCard;
