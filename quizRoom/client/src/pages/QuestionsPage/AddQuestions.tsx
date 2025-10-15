import { ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/Button";
import AddQuestionForm from "./components/AddQuestionForm";
import useGetSingleQuizService from "./hooks/useGetSingleQuizService";
import useGetAllQuestions from "./hooks/useGetAllQuestions";
import QuestionCard from "../../components/QuestionCard";
import { useNavigate } from "react-router-dom";

function AddQuestions() {
  const navigate = useNavigate();
  const {
    services: { getSingleQuizService },
  } = useGetSingleQuizService();
  const {
    services: { getAllQuestionService },
    functions: { handelDeleteQuestion },
  } = useGetAllQuestions();

  const allQuestion = getAllQuestionService?.data?.questions;
  const currentQuiz = getSingleQuizService?.data?.quiz;

  if (getSingleQuizService?.isLoading) {
    return <></>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-100 py-8">
      <Button
        variant="ghost"
        className=""
        leftIcon={<ArrowLeft size={16} />}
        onClick={() => {
          navigate(-1);
        }}
      >
        Back to Home
      </Button>
      <div className="items-start grid grid-cols-5 gap-4 w-full p-4">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8 col-span-3 ">
          <h1 className="text-2xl font-bold mb-2">{currentQuiz?.title}</h1>
          <p className="text-gray-600">{currentQuiz?.description}</p>
          <div className="flex flex-col gap-4 mt-6">
            {allQuestion?.map((question) => {
              return (
                <QuestionCard
                  key={question?._id}
                  question={question}
                  deleteQuestion={() => {
                    handelDeleteQuestion(question?._id);
                  }}
                />
              );
            })}
          </div>
        </div>
        <AddQuestionForm />
      </div>
    </div>
  );
}

export default AddQuestions;

{
  /* <div className="grid md:grid-cols-5 gap-6">
            <div className="md:col-span-3">
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Add a Question</h2>

                <div className="space-y-4">
                  <Input
                    label="Question"
                    placeholder="Enter your question"
                    value={questionText}
                    onChange={(e) => {
                      setQuestionText(e.target.value);
                      setQuestionError("");
                    }}
                    error={questionError}
                    fullWidth
                  />

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Answer Options
                    </label>
                    {options.map((option, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="flex-grow flex items-center">
                          <input
                            type="radio"
                            id={`option-${index}`}
                            name="correctOption"
                            checked={correctOption === index}
                            onChange={() => setCorrectOption(index)}
                            className="mr-2"
                          />
                          <input
                            type="text"
                            placeholder={`Option ${index + 1}`}
                            value={option}
                            onChange={(e) =>
                              handleOptionChange(index, e.target.value)
                            }
                            className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                          />
                        </div>
                        {options.length > 2 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveOption(index)}
                          >
                            <X size={16} />
                          </Button>
                        )}
                      </div>
                    ))}

                    {options.length < 6 && (
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Plus size={16} />}
                        onClick={handleAddOption}
                      >
                        Add Option
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Time Limit (seconds)
                      </label>
                      <div className="flex items-center">
                        <Clock size={16} className="text-gray-500 mr-2" />
                        <select
                          value={timeLimit}
                          onChange={(e) => setTimeLimit(Number(e.target.value))}
                          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                          <option value="10">10 seconds</option>
                          <option value="20">20 seconds</option>
                          <option value="30">30 seconds</option>
                          <option value="45">45 seconds</option>
                          <option value="60">60 seconds</option>
                          <option value="90">90 seconds</option>
                          <option value="120">2 minutes</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Points
                      </label>
                      <select
                        value={points}
                        onChange={(e) => setPoints(Number(e.target.value))}
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                      >
                        <option value="50">50 points</option>
                        <option value="100">100 points</option>
                        <option value="200">200 points</option>
                        <option value="500">500 points</option>
                        <option value="1000">1000 points</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Button onClick={handleAddQuestion}>Add Question</Button>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <span>Questions</span>
                  <span className="ml-2 bg-purple-100 text-purple-800 text-sm px-2 py-1 rounded-full">
                    {draftQuiz.questions.length}
                  </span>
                </h2>

                {draftQuiz.questions.length > 0 ? (
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {draftQuiz.questions.map((question, index) => (
                      <div
                        key={question.id}
                        className="bg-gray-50 p-3 rounded-md border border-gray-200"
                      >
                        <div className="flex justify-between">
                          <div className="font-medium mb-1">
                            Question {index + 1}
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveQuestion(question.id)}
                          >
                            <X size={16} className="text-red-500" />
                          </Button>
                        </div>
                        <div className="text-sm">{question.text}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {question.timeLimit}s • {question.points} points
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <HelpCircle className="mx-auto mb-2" />
                    <p>No questions added yet</p>
                  </div>
                )}

                <div className="mt-6">
                  <Button
                    onClick={handleCreateQuiz}
                    fullWidth
                    disabled={draftQuiz.questions.length === 0}
                    leftIcon={<Save size={16} />}
                  >
                    Create Quiz
                  </Button>
                </div>
              </div>
            </div>
          </div> */
}
