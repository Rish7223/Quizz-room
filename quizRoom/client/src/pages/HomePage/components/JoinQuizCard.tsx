import { Play, Users } from "lucide-react";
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
import { useNavigate } from "react-router-dom";
import { useQuizStore } from "../../../store/quizStore";

function JoinQuizCard() {
  const [name, setName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [joinError, setJoinError] = useState("");
  const navigate = useNavigate();
  const { setCurrentUser, getRoomByCode, joinRoom } = useQuizStore();

  const handleJoinQuiz = () => {
    if (!name.trim()) {
      return;
    }

    if (!joinCode.trim()) {
      setJoinError("Please enter a room code");
      return;
    }

    const room = getRoomByCode(joinCode.trim().toUpperCase());

    if (!room) {
      setJoinError("Room not found");
      return;
    }

    if (room.status !== "waiting") {
      setJoinError("This quiz has already started");
      return;
    }

    const userId = "participant-" + Date.now();
    setCurrentUser({ id: userId, name });

    const joined = joinRoom(joinCode.trim().toUpperCase(), { name });

    if (joined) {
      navigate(`/waiting?code=${joinCode.trim().toUpperCase()}`);
    } else {
      setJoinError("Could not join room");
    }
  };
  return (
    <Card className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Users className="mr-2 text-teal-600" />
          Join a Quiz
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600 mb-6">
          Join an existing quiz using a room code. Compete with others and see
          your ranking on the leaderboard.
        </p>
        <div className="space-y-4">
          <Input
            label="Your Name"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
          />
          <Input
            label="Room Code"
            placeholder="Enter 6-digit code"
            value={joinCode}
            onChange={(e) => {
              setJoinCode(e.target.value.toUpperCase());
              setJoinError("");
            }}
            error={joinError}
            fullWidth
          />
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleJoinQuiz}
          variant="secondary"
          fullWidth
          rightIcon={<Play size={16} />}
        >
          Join Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}

export default JoinQuizCard;
