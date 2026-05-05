import React from "react";
import Child from "./Child";

function App() {
  const name = "karan";
  const age = 20;

  return (
    <div>
      <Child name={name} age={age} />
    </div>
  );
}

export default App;