import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import apiService from "../../../services/axios.config";

interface IUserSubmit {
  name: string;
  email: string;
  password: string;
}

function useUserRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const userCreationMutation = useMutation({
    mutationFn: (data: IUserSubmit) => {
      return apiService
        .post("/user", {
          name: data.name,
          email: data.email,
          password: data.password,
        })
        .then((res) => {
          return res.data;
        });
    },
  });

  // FUNCTION/s
  const handleCreateQuiz = () => {
    if (!name.trim()) {
      return;
    }
    userCreationMutation.mutateAsync({ name, email, password }).then((res) => {
      console.log("User created:", res);
    });
  };
  return {
    states: { name, email, password, setName, setEmail, setPassword },
    functions: { handleCreateQuiz },
  };
}

export default useUserRegister;
