export default function StatusMessage({ text, type = "info" }) {
  const colors = {
    info: "text-gray-700",
    success: "text-green-600",
    error: "text-red-600",
  };

  return (
    <p className={`font-medium ${colors[type]}`}>
      {text}
    </p>
  );
}