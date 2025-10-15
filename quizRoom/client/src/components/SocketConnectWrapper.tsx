import React, { useEffect } from "react";
import { useSocketStore } from "../store/socket.store";

function SocketConnectWrapper({ children }: { children: React.ReactNode }) {
  const { connect } = useSocketStore();
  useEffect(() => {
    connect();
  }, [connect]);
  return <>{children}</>;
}

export default SocketConnectWrapper;
