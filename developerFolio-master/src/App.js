import React from "react";
import "./App.scss";
import Main from "./containers/Main";
import MagicCursor from "./components/MagicCursor/MagicCursor";

function App() {
  return (
    <div>
      <MagicCursor />
      <Main />
    </div>
  );
}

export default App;
