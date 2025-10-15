import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import UiModalContainer from "../../../components/ui/Modal";
import useCreateQuiz from "../hooks/useCreateQuiz";

interface IAddNewQuizModalProps {
  isOpen: boolean;
  handleCloseModal: () => void;
}
function AddNewQuizModal({ isOpen, handleCloseModal }: IAddNewQuizModalProps) {
  const {
    states: { title, description, setTitle, setDescription },
    mutations: { createQuizMutation },
    functions: { quizSubmitHandler },
  } = useCreateQuiz({ closeModal: handleCloseModal });

  return (
    <UiModalContainer
      handleCloseModal={handleCloseModal}
      headSection={<p className="text-lg font-medium">Add New Quiz</p>}
      isOpen={isOpen}
      containerClass="flex flex-col gap-2 w-[500px]"
    >
      <section className="flex flex-col space-y-4">
        <Input
          label="Title"
          placeholder="Enter quiz title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <Input
          label="Description"
          placeholder="Enter quiz description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
        />
      </section>
      <section className="w-full flex items-center gap-4">
        <Button variant="outline" onClick={handleCloseModal}>
          Cancel
        </Button>
        <Button
          variant="primary"
          isLoading={createQuizMutation.isPending}
          onClick={quizSubmitHandler}
        >
          Submit
        </Button>
      </section>
    </UiModalContainer>
  );
}

export default AddNewQuizModal;
