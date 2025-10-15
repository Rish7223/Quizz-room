import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import useAddEditQuestions from "../hooks/useAddEditQuestions";

function AddQuestionForm() {
  const {
    states: {
      options,
      questionText,
      setQuestionText,
      questionError,
      setQuestionError,
      correctOption,
      setCorrectOption,
    },
    mutations: { addQuestionMutation },
    functions: { handleOptionChange, handleAddQuestion },
  } = useAddEditQuestions();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 col-span-2 sticky top-4">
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
          <div className="flex flex-col  gap-4">
            {options.map((option, index) => (
              <div
                key={`option-${index}`}
                className="flex-grow flex items-center"
              >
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
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
              </div>
            ))}
          </div>
        </div>

        <Button
          isLoading={addQuestionMutation.isPending}
          size="lg"
          fullWidth
          onClick={handleAddQuestion}
        >
          Add Question
        </Button>
      </div>
    </div>
  );
}

export default AddQuestionForm;
