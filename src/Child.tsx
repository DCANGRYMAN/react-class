interface ChildProps {
  message: string;
}

export default function Child({ message }: ChildProps) {
  return (
    <div style={{ border: "1px solid gray", padding: "1rem", marginTop: "1rem" }}>
      <h3>Child Component</h3>
      <p>Message by props: <b>{message}</b></p>
    </div>
  );
}
