export default function GrandChild({ setMessage }) {
  return (
    <div>
      <h4>GrandChild Component</h4>
      <button onClick={() => setMessage("Message changed from GrandChild")}>
        Change Message
      </button>
    </div>
  );
}
