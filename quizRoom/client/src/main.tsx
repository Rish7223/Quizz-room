import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import "./index.css";
import Dashboard from "./pages/Dashboard/Dashboard";
import { HomePage } from "./pages/HomePage/HomePage";
import AddQuestions from "./pages/QuestionsPage/AddQuestions";

import SocketConnectWrapper from "./components/SocketConnectWrapper";
import HostGameRoom from "./pages/GameRoom/HostGameRoom";
import HostWaitingRoom from "./pages/HostWaitingRoom/WaitingRoom";
import JoinRoom from "./pages/JoinRoom/JoinRoom";
import queryClientGlobal from "./services/tanstackQuery.config";
import AttendeeGameRoom from "./pages/GameRoom/AttendeeGameRoom";
import QuizResults from "./pages/QuizResult/QuizResultPage";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClientGlobal}>
      <SocketConnectWrapper>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/questions/:quizId" element={<AddQuestions />} />
            <Route path="/join" element={<JoinRoom />} />
            <Route path="/waiting/:roomId" element={<HostWaitingRoom />} />
            <Route path="/play/:roomId" element={<HostGameRoom />} />
            <Route path="/game/:attendeeId" element={<AttendeeGameRoom />} />
            <Route path="/result/:roomId" element={<QuizResults />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </SocketConnectWrapper>
    </QueryClientProvider>
  </StrictMode>
);
