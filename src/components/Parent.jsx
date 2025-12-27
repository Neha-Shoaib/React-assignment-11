import { useState } from "react";
import Child from "./Child";

export default function Parent() {
  const [message, setMessage] = useState("Hello from Parent");

  return (
    <div>
      <h2>Parent Component</h2>
      <Child message={message} setMessage={setMessage} />
    </div>
  );
}
