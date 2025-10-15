import LoginCard from "./components/LoginCard";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-100 p-10 flex items-center">
      <div className="mx-auto flex w-full items-center gap-10">
        {/* Something */}

        <div className="sm:text-center lg:text-left flex-1">
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">Create Interactive</span>
            <span className="block text-purple-600">Live Quizzes</span>
          </h1>
          <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
            Engage your audience with real-time quizzes. Perfect for classrooms,
            team building, or fun with friends.
          </p>
        </div>

        {/* hello */}

        <div className="flex-1 flex items-center gap-8 px-40">
          {/* <CreateQuizCard />
          <JoinQuizCard /> */}
          <LoginCard />
        </div>
      </div>
    </div>
  );
};
