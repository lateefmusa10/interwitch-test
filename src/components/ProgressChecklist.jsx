export default function ProgressChecklist({ steps }) {
  return (
    <ul>
      {steps.map((step, i) => (
        <li key={i}>
          {step.completed ? "✔" : "✖"} {step.name}
        </li>
      ))}
    </ul>
  );
}