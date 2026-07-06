import React from "react";
import AppRoutes from "./routes/AppRoutes";

function App({ mode, setMode }) {
  return <AppRoutes mode={mode} setMode={setMode} />;
}

export default App;