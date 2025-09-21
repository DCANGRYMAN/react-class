import { useState } from "react";
import Child from "./Child";
import { UserProvider, useUser } from "./UserContext";

function Content() {
  const { name, setName } = useUser();
  const [input, setInput] = useState("");

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>

      {/* Exemplo de props */}
      <Child message="__MESSAGE_TOKEN_BY_PROPS__" />

      {/* Exemplo com Context */}

      <p>User: <b>{name}</b></p>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Try a new name"
      />
      <button onClick={() => setName(input)}>change</button>
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      <Content />
    </UserProvider>
  );
}
