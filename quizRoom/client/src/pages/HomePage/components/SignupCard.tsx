import { ArrowRight, User } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../components/ui/Card";
import { Input } from "../../../components/ui/Input";
import useUserRegister from "../hooks/useUserRegister";

function SignUpCard() {
  const {
    states: { email, name, password, setEmail, setName, setPassword },
    functions: { handleCreateQuiz },
  } = useUserRegister();

  return (
    <Card className="animate-fade-in w-full ">
      <CardHeader>
        <CardTitle className="flex items-center">
          <User className="mr-2 text-purple-600" />
          Sign Up
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-600 mb-6">
          Create an account or log in to access your quizzes and track your
          progress.
        </p>
        <Input
          label="Your Name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
        <Input
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          fullWidth
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
        />
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleCreateQuiz}
          fullWidth
          rightIcon={<ArrowRight size={16} />}
        >
          Signup
        </Button>
      </CardFooter>
    </Card>
  );
}

export default SignUpCard;
