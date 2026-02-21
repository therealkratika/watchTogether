import { useEffect } from "react";
import { socket } from "./socket";

function App() {
  useEffect(() => {
    socket.on("connect", () => {
      console.log("🟢 Connected to server:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("🔴 Disconnected from server");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>🎬 Watch Party</h1>
      <p>Phase 1: Socket connection check</p>
      <p>Open console to see socket status</p>
    </div>
  );
}

export default App;