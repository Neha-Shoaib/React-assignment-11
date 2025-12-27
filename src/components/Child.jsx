import GrandChild from "./GrandChild";

export default function Child({ message, setMessage }) {
  return (
    <div>
      <h3>Child Component</h3>
      <p>{message}</p>
      <GrandChild setMessage={setMessage} />
    </div>
  );
}
