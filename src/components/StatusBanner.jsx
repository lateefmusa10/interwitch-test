export default function StatusBanner({ ready }) {
  return (
    <div>
      {ready ? (
        <p style={{ color: "green" }}>✅ You are ready to start</p>
      ) : (
        <p style={{ color: "orange" }}>⚠️ You are almost ready</p>
      )}
    </div>
  );
}