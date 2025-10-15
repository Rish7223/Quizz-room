import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Copy, Play, Share2 } from "lucide-react";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import useGetRoomDetails from "../hooks/useRoom";

function RoomCodeCard() {
  const [copied, setCopied] = useState(false);
  const {
    data: { roomDetails },
    services: { getRoomService },
    mutations: { updatedRoomMutation },
    functions: { updateRoom },
  } = useGetRoomDetails();

  if (!roomDetails || getRoomService?.isLoading) {
    return <></>;
  }

  const copyRoomCode = async () => {
    try {
      await navigator.clipboard.writeText(roomDetails?.roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy room code:", err);
    }
  };
  return (
    <div className=" w-96">
      <Card className="mb-6 bg-blue-50 border-blue-200 ">
        <CardHeader>
          <CardTitle className="text-blue-900 flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Room Code
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col items-center gap-4">
              <Input
                value={roomDetails?.roomCode}
                readOnly
                className="text-center text-2xl font-bold bg-white border-blue-300"
              />

              <section className="flex items-center gap-4 w-full justify-center">
                <Button onClick={copyRoomCode} variant="outline">
                  <Copy className="h-4 w-4 mr-2" />
                  {copied ? "Copied!" : "Copy"}
                </Button>
                <Button
                  onClick={() => {}}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </section>
            </div>
            <p className="text-sm text-blue-700 text-center">
              Share this code with participants to join the quiz
            </p>
          </div>
        </CardContent>
      </Card>
      <Button
        isLoading={updatedRoomMutation.isPending}
        onClick={() => {
          updateRoom({
            status: "started",
          });
        }}
        variant="primary"
        size="lg"
        className="w-full"
        rightIcon={<Play />}
      >
        Start Quiz
      </Button>
    </div>
  );
}

export default RoomCodeCard;
