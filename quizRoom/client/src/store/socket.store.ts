// stores/useSocketStore.ts
import { create } from "zustand";
import {
  connectSocket,
  disconnectSocket,
  getSocket,
} from "../services/socket.config";

interface SocketStore {
  connect: () => void;
  disconnect: () => void;
  socket: ReturnType<typeof getSocket> | null;
}

export const useSocketStore = create<SocketStore>((set) => ({
  connect: () => {
    const sock = connectSocket();
    set({ socket: sock });
  },
  disconnect: () => {
    disconnectSocket();
    set({ socket: null });
  },
  socket: null,
}));
