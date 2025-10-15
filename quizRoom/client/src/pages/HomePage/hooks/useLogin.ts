import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import apiService from "../../../services/axios.config";
import { useNavigate } from "react-router-dom";

interface IUserSubmit {
  email: string;
  password: string;
}

function useLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const userLoginMutation = useMutation({
    mutationFn: (data: IUserSubmit) => {
      return apiService
        .post("/user/login", {
          email: data.email,
          password: data.password,
        })
        .then((res) => {
          return res.data;
        });
    },
  });

  // FUNCTION/s
  const handleLoginQuiz = () => {
    userLoginMutation.mutateAsync({ email, password }).then(() => {
      navigate("/dashboard");
    });
  };
  return {
    states: { name, email, password, setEmail, setPassword },
    functions: { handleLoginQuiz },
    mutations: { userLoginMutation },
  };
}

export default useLogin;
