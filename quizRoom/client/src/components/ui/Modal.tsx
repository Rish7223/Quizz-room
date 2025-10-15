import { Dialog, DialogPanel } from "@headlessui/react";

import { X } from "lucide-react";
import { Button } from "./Button";

type ModalWrapperProps = {
  isOpen: boolean;
  handleCloseModal: () => void;
  isLoading?: boolean;
  headSection?: React.ReactNode;
  containerClass?: string;
  children: React.ReactNode;
  disableCloseButton?: boolean;
  LoaderComponent?: React.ReactNode;
};

const DefaultLoaderComponent = (
  <div className="flex items-center justify-center bg-extraLightGray animate-pulse w-full rounded h-72" />
);

const UiModalContainer = ({
  isOpen,
  isLoading,
  headSection,
  containerClass,
  children,
  disableCloseButton,
  handleCloseModal,
  LoaderComponent = DefaultLoaderComponent,
}: ModalWrapperProps) => {
  return (
    <Dialog
      as="div"
      className="relative z-50 focus:outline-none"
      open={isOpen}
      onClose={handleCloseModal}
    >
      <div className="fixed inset-0 z-50 w-screen overflow-y-auto backdrop-blur-sm" />
      <div className="fixed inset-0 z-50 w-screen bg-slate-400/20 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className={`relative bg-white rounded-lg px-6 py-6 flex flex-col gap-4 shadow-xl  duration-100 ease-in data-[closed]:scale-50 data-[closed]:opacity-0 ${containerClass}`}
          >
            <section className="flex items-start justify-between gap-8 ">
              {headSection}
              {!disableCloseButton ? (
                <Button
                  leftIcon={<X className="size-5" />}
                  variant="ghost"
                  onClick={handleCloseModal}
                  disabled={disableCloseButton}
                />
              ) : null}
            </section>
            {isLoading ? LoaderComponent : children}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};

export default UiModalContainer;
