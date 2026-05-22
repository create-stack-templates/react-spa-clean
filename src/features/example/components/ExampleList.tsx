import { useExamples } from "../hooks/useExample";

export function ExampleList() {
  const { data: examples, error, isLoading } = useExamples();

  if (isLoading) {
    return <p>Loading examples...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error}</p>;
  }

  if (!examples || examples.length === 0) {
    return <p>No examples found.</p>;
  }

  return (
    <div>
      <h1>Examples</h1>
      <p style={{ color: "#666", marginBottom: "1.5rem" }}>
        This feature demonstrates the architecture pattern. Each feature has its
        own components, hooks, services, and types.
      </p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {examples.map((example) => (
          <li
            key={example.id}
            style={{
              padding: "1rem",
              marginBottom: "0.75rem",
              border: "1px solid #e2e8f0",
              borderRadius: "0.5rem",
            }}
          >
            <h3 style={{ margin: "0 0 0.5rem" }}>{example.title}</h3>
            <p style={{ margin: 0, color: "#555" }}>{example.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
