import { Play, Users } from "lucide-react";
import { Button } from "../../components/ui/Button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/Card";
import { Input } from "../../components/ui/Input";
import useJoinRoom from "./hooks/useJoinRoom";

const JoinRoom = () => {
  const {
    states: {
      waitingStarted,
      roomCode,
      setRoomCode,
      playerName,
      setPlayerName,
    },
    functions: { handleJoin },
    mutations: { createAttendeeMutation },
  } = useJoinRoom();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900">
              Join Quiz Room
            </CardTitle>
            <p className="text-gray-600 mt-2">
              Enter the room code to join the live quiz
            </p>
          </CardHeader>

          {waitingStarted ? (
            <CardContent>
              <div>
                <h3 className="font-medium">
                  Waiting for host to accept the request!!!!
                </h3>
              </div>
            </CardContent>
          ) : (
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Input
                  label=" Room Code"
                  id="roomCode"
                  type="text"
                  placeholder="Enter room code (e.g., QZ123)"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  className="mt-1  "
                  maxLength={6}
                />
                <Input
                  label="Your Name"
                  id="playerName"
                  type="text"
                  placeholder="Enter your name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="mt-1"
                  maxLength={50}
                />
              </div>

              <div className="space-y-3">
                <Button
                  isLoading={createAttendeeMutation?.isPending}
                  onClick={handleJoin}
                  className="w-full bg-blue-600 hover:bg-blue-700 h-12"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Join Room
                </Button>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
};

export default JoinRoom;
