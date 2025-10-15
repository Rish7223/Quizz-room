import { Plus } from "lucide-react";
import { useState } from "react";
import Navbar from "../../components/Navbar";
import SingleQuizCard from "./components/SingleQuizCard";
import { Button } from "../../components/ui/Button";
import AddNewQuizModal from "./components/AddNewQuizModal";
import useAllQuizService from "./hooks/useAllQuizService";

function Dashboard() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    services: { quizService },
  } = useAllQuizService();

  const quizzes = quizService?.data?.quizzes || [];
  return (
    <div className="w-full flex flex-col h-screen">
      <Navbar />
      <div className="flex-1 w-full flex ">
        <section className="w-80 p-4 border-r border-gray-200 ">
          <Button
            variant="primary"
            leftIcon={<Plus />}
            className="w-full"
            onClick={() => {
              setIsOpen(true);
            }}
          >
            Create a Quiz
          </Button>
        </section>

        <div className="p-4 grid grid-cols-3 gap-4 items-start">
          {quizzes?.map((quiz) => {
            return <SingleQuizCard key={quiz._id} quiz={quiz} />;
          })}
        </div>
      </div>
      <AddNewQuizModal
        isOpen={isOpen}
        handleCloseModal={() => {
          setIsOpen(false);
        }}
      />
    </div>
  );
}

export default Dashboard;
