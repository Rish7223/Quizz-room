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
import useLogin from "../hooks/useLogin";

function LoginCard() {
  const {
    states: { email, password, setEmail, setPassword },
    functions: { handleLoginQuiz },
    mutations: { userLoginMutation },
  } = useLogin();

  return (
    <Card className="animate-fade-in w-full ">
      <CardHeader>
        <CardTitle className="flex items-center">
          <User className="mr-2 text-purple-600" />
          Login
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-600 mb-6">
          Login to your account to access your quizzes and track your progress.
        </p>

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
          isLoading={userLoginMutation.isPending}
          onClick={handleLoginQuiz}
          fullWidth
          rightIcon={<ArrowRight size={16} />}
        >
          Login
        </Button>
      </CardFooter>
    </Card>
  );
}

export default LoginCard;
