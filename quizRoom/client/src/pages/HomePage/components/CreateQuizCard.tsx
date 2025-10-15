import { ArrowRight, Edit3 } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import { useState } from "react";
import { useQuizStore } from "../../../store/quizStore";
import { useNavigate } from "react-router-dom";

function CreateQuizCard() {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { setCurrentUser } = useQuizStore();

  // FUNCTION/s
  const handleCreateQuiz = () => {
    if (!name.trim()) {
      return;
    }
    setCurrentUser({ id: "host-" + Date.now(), name });
    navigate("/create");
  };
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Edit3 className="mr-2 text-purple-600" />
          Create a Quiz
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-6">
          Create your own quiz and invite others to play. Set custom questions,
          time limits, and track responses in real-time.
        </p>
        <Input
          label="Your Name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleCreateQuiz}
          fullWidth
          rightIcon={<ArrowRight size={16} />}
        >
          Create Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}

export default CreateQuizCard;
